import { HttpClient } from '@angular/common/http';
import {
  Component,
  effect,
  inject,
  resource,
  ResourceRef,
  signal,
  ChangeDetectionStrategy,
} from '@angular/core';
import { form, FormField, required, validate } from '@angular/forms/signals';
import {
  isSmtpTlsMode,
  MailConfigDTO,
  MailConfigUpdateDTO,
  SMTP_TLS_MODE_DEFAULT_PORTS,
  SMTP_TLS_MODES,
  SmtpTlsMode,
} from '@netweave/api-types';
import { isEmail } from 'class-validator';
import { catchError, firstValueFrom, of, take, tap } from 'rxjs';
import { LoadingState } from '../../types/loading-state.type';

interface MailSettingsFormModel {
  host: string;
  port: number;
  tlsMode: SmtpTlsMode;
  noAuth: boolean;
  authUser: string;
  authPass: string;
  fromName: string;
  fromAddress: string;
}

const EMPTY_MODEL: MailSettingsFormModel = {
  host: '',
  port: 465,
  tlsMode: 'implicit',
  noAuth: false,
  authUser: '',
  authPass: '',
  fromName: 'Netweave',
  fromAddress: '',
};

const TLS_MODE_LABELS: Record<SmtpTlsMode, string> = {
  implicit: 'SSL/TLS (Port 465)',
  starttls: 'STARTTLS (Port 587)',
  none: 'Unverschlüsselt (in Produktion gesperrt)',
};

// using the other encrypted mode's port is always a misconfiguration
const OTHER_ENCRYPTED_MODE_PORT: Partial<Record<SmtpTlsMode, number>> = {
  implicit: SMTP_TLS_MODE_DEFAULT_PORTS.starttls,
  starttls: SMTP_TLS_MODE_DEFAULT_PORTS.implicit,
};

@Component({
  selector: 'app-mail-settings',
  imports: [FormField],
  templateUrl: './mail-settings.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./mail-settings.component.scss'],
})
export class MailSettingsComponent {
  private http = inject(HttpClient);

  protected saveState = signal<LoadingState>('initial');
  protected testState = signal<LoadingState>('initial');
  protected testRecipient = signal('');
  protected hasPassword = signal(false);
  protected readonly tlsModes = SMTP_TLS_MODES;
  protected readonly tlsModeLabels = TLS_MODE_LABELS;

  protected settingsModel = signal<MailSettingsFormModel>(EMPTY_MODEL);

  protected settingsResource: ResourceRef<MailConfigDTO | null | undefined> =
    resource({
      loader: () =>
        firstValueFrom(
          this.http
            .get<MailConfigDTO>('/api/mail-config')
            .pipe(catchError(() => of(null))),
        ),
    });

  protected settingsForm = form(this.settingsModel, (schemaPath) => {
    required(schemaPath.host);
    required(schemaPath.fromName);

    validate(schemaPath.fromAddress, ({ value }) =>
      isEmail(value())
        ? null
        : { kind: 'format', message: 'Ungültige Email-Adresse.' },
    );

    validate(schemaPath.port, ({ value }) =>
      value() >= 1 && value() <= 65535
        ? null
        : { kind: 'range', message: 'Port muss zwischen 1 und 65535 liegen.' },
    );

    validate(schemaPath.port, ({ value, valueOf }) =>
      OTHER_ENCRYPTED_MODE_PORT[valueOf(schemaPath.tlsMode)] === Number(value())
        ? {
            kind: 'tlsModeMismatch',
            message: 'Port passt nicht zur gewählten Verschlüsselung.',
          }
        : null,
    );
  });

  public constructor() {
    effect(() => {
      const config = this.settingsResource.value();
      if (!config) return;

      this.hasPassword.set(config.hasPassword);
      this.settingsModel.set({
        host: config.host,
        port: config.port,
        tlsMode: config.tlsMode,
        noAuth: !config.authUser,
        authUser: config.authUser ?? '',
        authPass: '',
        fromName: config.fromName,
        fromAddress: config.fromAddress,
      });
    });
  }

  protected async submit() {
    if (this.settingsForm().invalid()) return;

    this.saveState.set('pending');
    const model = this.settingsModel();

    // noAuth clears any stored credentials; otherwise an empty password field
    // means "keep the current password" (see MailConfigUpdateDTO.authPass)
    const dto: MailConfigUpdateDTO = {
      host: model.host,
      port: Number(model.port),
      tlsMode: model.tlsMode,
      authUser: model.noAuth ? undefined : model.authUser || undefined,
      authPass: model.noAuth ? '' : model.authPass || undefined,
      fromName: model.fromName,
      fromAddress: model.fromAddress,
    };

    this.http
      .put<MailConfigDTO>('/api/mail-config', dto)
      .pipe(
        take(1),
        tap((config) => {
          this.saveState.set('success');
          this.hasPassword.set(config.hasPassword);
          this.settingsModel.update((current) => ({
            ...current,
            authPass: '',
          }));
        }),
        catchError(() => {
          this.saveState.set('error');
          return of(null);
        }),
      )
      .subscribe();
  }

  /** follows the mode with its default port, unless a custom (non-default) port was entered */
  protected applyDefaultPort(selectedMode: string) {
    if (!isSmtpTlsMode(selectedMode)) return;

    this.settingsModel.update((current) =>
      Object.values(SMTP_TLS_MODE_DEFAULT_PORTS).includes(Number(current.port))
        ? { ...current, port: SMTP_TLS_MODE_DEFAULT_PORTS[selectedMode] }
        : current,
    );
  }

  protected async sendTestMail() {
    const to = this.testRecipient();
    if (!isEmail(to)) return;

    this.testState.set('pending');

    this.http
      .post<{ success: boolean }>('/api/mail-config/test', { to })
      .pipe(
        take(1),
        tap(({ success }) => this.testState.set(success ? 'success' : 'error')),
        catchError(() => {
          this.testState.set('error');
          return of(null);
        }),
      )
      .subscribe();
  }
}

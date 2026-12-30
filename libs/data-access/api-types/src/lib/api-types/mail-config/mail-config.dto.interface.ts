import { SmtpTlsMode } from './smtp-tls-mode.type';

export interface MailConfigDTO {
  host: string;
  port: number;
  tlsMode: SmtpTlsMode;
  authUser: string | null;
  hasPassword: boolean;
  fromName: string;
  fromAddress: string;
  updatedAt: Date | null;
}

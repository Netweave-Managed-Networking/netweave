import {
  IsEmail,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';
import { SMTP_TLS_MODES, SmtpTlsMode } from './smtp-tls-mode.type';

export class MailConfigUpdateDTO {
  @IsNotEmpty()
  @IsString()
  declare public host: string;

  @IsInt()
  @Min(1)
  @Max(65535)
  declare public port: number;

  // 'none' passes here but is rejected server-side in production
  @IsIn(SMTP_TLS_MODES)
  declare public tlsMode: SmtpTlsMode;

  @IsOptional()
  @IsString()
  declare public authUser?: string;

  // omitted/undefined keeps the currently stored password, '' clears it
  @IsOptional()
  @IsString()
  declare public authPass?: string;

  @IsNotEmpty()
  @IsString()
  declare public fromName: string;

  @IsNotEmpty()
  @IsEmail()
  declare public fromAddress: string;
}

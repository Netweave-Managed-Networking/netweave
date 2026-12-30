/**
 * how the SMTP connection is encrypted:
 * - implicit: TLS from the first byte (SSL/TLS; usually port 465)
 * - starttls: plain-text greeting, then upgraded via STARTTLS (usually port 587);
 *   the upgrade is mandatory, a server without STARTTLS fails instead of falling back to plain text
 * - none: unencrypted, only for local instances and e2e (e.g. a mailcatcher); rejected in production
 */
export const SMTP_TLS_MODES = ['implicit', 'starttls', 'none'] as const;

export type SmtpTlsMode = (typeof SMTP_TLS_MODES)[number];

export const isSmtpTlsMode = (value: unknown): value is SmtpTlsMode =>
  SMTP_TLS_MODES.includes(value as SmtpTlsMode);

/** the usual port per mode; the mail provider's SMTP guide has the final say */
export const SMTP_TLS_MODE_DEFAULT_PORTS: Record<SmtpTlsMode, number> = {
  implicit: 465,
  starttls: 587,
  none: 1025, // local mailcatcher (Mailpit)
};

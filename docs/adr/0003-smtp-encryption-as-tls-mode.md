# SMTP encryption as a TLS mode, production only encrypted

The mail config sets how the SMTP connection is encrypted (`SMTP_TLS_MODE` / `tlsMode`): `implicit` (TLS from the first byte, usually port 465), `starttls` (plain-text greeting, then a mandatory STARTTLS upgrade, usually port 587) or `none` (unencrypted, for local instances and e2e with Mailpit, usually port 1025).
The mail provider decides the mode and port. If it offers both, `implicit` is preferred (RFC 8314).

With `NODE_ENV=production`, `none` is rejected, both when saving on the mail settings page and when sending. `starttls` always runs with `requireTLS`: if the server doesn't offer STARTTLS, sending fails instead of continuing in plain text. Both allowed modes are therefore equally encrypted.

An unset or invalid `SMTP_TLS_MODE` counts as `none`. That's legitimate in production, because a config saved on the mail settings page overrides the env vars. The old `SMTP_SECURE` is no longer read; the API logs a warning while it's still set. Existing rows were migrated: `secure=true` on any port except 587 became `implicit`, everything else `starttls`.

When the mode changes, the mail settings page fills in the usual port. It refuses to save with the other encrypted mode's port (e.g. `implicit` on 587), because that pair always fails. This is a helper, not a full check: other ports are accepted, and the API doesn't check the port.

## Considered Options

- **Keep `secure` as a yes/no flag:** in nodemailer, `secure` only means "TLS from the first byte", not "encrypted". `false` meant opportunistic STARTTLS, which silently sends plain text if the server doesn't offer STARTTLS or the offer is stripped in transit. `true` on port 587 fails with `wrong version number`.
- **Always force `implicit`:** providers that only offer port 587 (e.g. Microsoft 365) couldn't be used, and Mailpit runs locally without TLS.
- **Automatic fallback from `implicit` to `starttls`:** slows every send, hides misconfigurations, and puts downgrade logic in the security path. Instead, the mode is chosen once by hand and checked with a test mail.
- **Derive the mode from the port:** on non-standard ports (e.g. 2525) a server can speak either.

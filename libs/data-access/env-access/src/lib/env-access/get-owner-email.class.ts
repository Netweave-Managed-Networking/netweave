import { isEmail } from 'class-validator';

export abstract class GetOwnerEmail {
  public static raw(): string | undefined {
    return process.env['OWNER_EMAIL'];
  }

  /**
   * parses the `OWNER_EMAIL` env variable
   *
   * @returns the lowercased email or `null` if unset
   * @throws Error on an invalid email so a misconfigured instance fails on startup
   */
  public static parsed(): string | null {
    const raw = this.raw();
    const email = this.raw()?.trim().toLowerCase();
    if (!email) return null;
    if (!isEmail(email))
      throw new Error(`OWNER_EMAIL: invalid email "${raw?.trim()}"`);
    return email;
  }
}

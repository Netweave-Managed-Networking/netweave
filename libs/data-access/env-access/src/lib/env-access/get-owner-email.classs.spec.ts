import { GetOwnerEmail } from './get-owner-email.class';

describe('GetOwnerEmail', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  describe('raw', () => {
    it('returns raw string set in env.OWNER_EMAIL', () => {
      vi.stubEnv('OWNER_EMAIL', ' Owner@Example.com ');

      expect(GetOwnerEmail.raw()).toBe(' Owner@Example.com ');
    });

    it('returns undefined when unset', () => {
      vi.stubEnv('OWNER_EMAIL', undefined);

      expect(GetOwnerEmail.raw()).toBeUndefined();
    });
  });

  describe('parsed', () => {
    it('returns null when unset', () => {
      vi.stubEnv('OWNER_EMAIL', undefined);

      expect(GetOwnerEmail.parsed()).toBeNull();
    });

    it('returns null when blank', () => {
      vi.stubEnv('OWNER_EMAIL', '  ');

      expect(GetOwnerEmail.parsed()).toBeNull();
    });

    it('returns the trimmed, lowercased email', () => {
      vi.stubEnv('OWNER_EMAIL', ' Owner@Example.com ');

      expect(GetOwnerEmail.parsed()).toBe('owner@example.com');
    });

    it('throws on an invalid email', () => {
      vi.stubEnv('OWNER_EMAIL', ' @example.com ');

      expect(() => GetOwnerEmail.parsed()).toThrow(
        'OWNER_EMAIL: invalid email "@example.com"',
      );
    });
  });
});

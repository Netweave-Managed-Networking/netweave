import { createTransport } from 'nodemailer';
import { Repository } from 'typeorm';
import { encryptSecret } from './crypto.util';
import { MailConfig } from './mail-config.entity';
import { MailService } from './mail.service';

jest.mock('nodemailer', () => ({
  createTransport: jest.fn(),
}));

const createTransportMock = createTransport as jest.Mock;
const sendMailMock = jest.fn();

type MockRepo = Partial<Record<keyof Repository<MailConfig>, jest.Mock>>;

const createMockRepository = (): MockRepo => ({
  findOne: jest.fn(),
});

describe('MailService', () => {
  let service: MailService;
  let repository: MockRepo;

  const originalEnv = process.env;

  beforeEach(() => {
    repository = createMockRepository();
    service = new MailService(repository as unknown as Repository<MailConfig>);

    process.env = {
      ...originalEnv,
      // a local .env (loaded by Nx) may set production, which refuses tlsMode 'none'
      NODE_ENV: 'test',
      JWT_SECRET: 'test_jwt_secret',
      SMTP_HOST: 'localhost',
      SMTP_PORT: '1025',
      SMTP_TLS_MODE: 'none',
      SMTP_USER: '',
      SMTP_PASSWORD: '',
      MAIL_FROM_NAME: 'Netweave',
      MAIL_FROM_ADDRESS: 'info@netweave.de',
    };

    createTransportMock.mockReturnValue({ sendMail: sendMailMock });

    jest.spyOn(console, 'log').mockImplementation(() => undefined);
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    process.env = originalEnv;
    jest.clearAllMocks();
  });

  describe('getEffectiveConfig', () => {
    it('falls back to env vars when there is no DB row', async () => {
      repository.findOne?.mockResolvedValue(null);

      const config = await service.getEffectiveConfig();

      expect(config).toEqual({
        host: 'localhost',
        port: 1025,
        tlsMode: 'none',
        authUser: undefined,
        authPass: undefined,
        fromName: 'Netweave',
        fromAddress: 'info@netweave.de',
      });
    });

    it('uses the DB row (decrypted) when one exists', async () => {
      const encrypted = encryptSecret('super-secret');
      repository.findOne?.mockResolvedValue({
        host: 'smtp.example.com',
        port: 587,
        tlsMode: 'starttls',
        authUser: 'smtp-user',
        authPassEncrypted: encrypted,
        fromName: 'Custom Sender',
        fromAddress: 'custom@example.com',
      });

      const config = await service.getEffectiveConfig();

      expect(config).toEqual({
        host: 'smtp.example.com',
        port: 587,
        tlsMode: 'starttls',
        authUser: 'smtp-user',
        authPass: 'super-secret',
        fromName: 'Custom Sender',
        fromAddress: 'custom@example.com',
      });
    });
  });

  describe('sendMail', () => {
    it('builds a transporter from the effective config and sends the mail', async () => {
      repository.findOne?.mockResolvedValue(null);
      sendMailMock.mockResolvedValue(undefined);

      const result = await service.sendMail({
        to: 'nt@example.com',
        subject: 'Hallo',
        html: '<p>Hallo</p>',
      });

      expect(result).toBe(true);
      expect(createTransportMock).toHaveBeenCalledWith({
        host: 'localhost',
        port: 1025,
        secure: false,
        requireTLS: false,
        ignoreTLS: true,
        auth: undefined,
      });
      expect(sendMailMock).toHaveBeenCalledWith({
        from: '"Netweave" <info@netweave.de>',
        to: 'nt@example.com',
        subject: 'Hallo',
        html: '<p>Hallo</p>',
      });
    });

    it('returns false and does not throw when sending fails', async () => {
      repository.findOne?.mockResolvedValue(null);
      sendMailMock.mockRejectedValue(new Error('connection refused'));

      const result = await service.sendMail({
        to: 'nt@example.com',
        subject: 'Hallo',
        html: '<p>Hallo</p>',
      });

      expect(result).toBe(false);
    });

    it('builds the transporter from the current config on every send', async () => {
      sendMailMock.mockResolvedValue(undefined);
      process.env.SMTP_USER = 'smtp-user';
      process.env.SMTP_PASSWORD = 'env-secret';

      repository.findOne?.mockResolvedValue({
        host: 'localhost',
        port: 1025,
        tlsMode: 'none',
        authUser: 'smtp-user',
        authPassEncrypted: encryptSecret('wrong-secret'),
        fromName: 'Netweave',
        fromAddress: 'info@netweave.de',
      });
      await service.sendMail({ to: 'a@example.com', subject: 's', html: 'h' });

      repository.findOne?.mockResolvedValue(null);
      await service.sendMail({ to: 'b@example.com', subject: 's', html: 'h' });

      expect(createTransportMock).toHaveBeenLastCalledWith(
        expect.objectContaining({
          auth: { user: 'smtp-user', pass: 'env-secret' },
        }),
      );
    });
  });

  describe('TLS mode', () => {
    beforeEach(() => {
      repository.findOne?.mockResolvedValue(null);
      sendMailMock.mockResolvedValue(undefined);
    });

    const send = () =>
      service.sendMail({ to: 'a@example.com', subject: 's', html: 'h' });

    it.each([
      ['implicit', { secure: true, requireTLS: false, ignoreTLS: false }],
      ['starttls', { secure: false, requireTLS: true, ignoreTLS: false }],
      ['none', { secure: false, requireTLS: false, ignoreTLS: true }],
    ])('maps %s to the nodemailer TLS options', async (mode, options) => {
      process.env.SMTP_TLS_MODE = mode;

      await send();

      expect(createTransportMock).toHaveBeenCalledWith(
        expect.objectContaining(options),
      );
    });

    it.each([
      ['unset', undefined],
      ['invalid', 'true'],
    ])('falls back to none when SMTP_TLS_MODE is %s', async (_, value) => {
      if (value === undefined) delete process.env.SMTP_TLS_MODE;
      else process.env.SMTP_TLS_MODE = value;

      const config = await service.getEffectiveConfig();

      expect(config.tlsMode).toBe('none');
    });

    it('refuses to send unencrypted in production', async () => {
      process.env.NODE_ENV = 'production';
      process.env.SMTP_TLS_MODE = 'none';

      const result = await send();

      expect(result).toBe(false);
      expect(createTransportMock).not.toHaveBeenCalled();
    });

    it.each(['implicit', 'starttls'])(
      'sends with %s in production',
      async (mode) => {
        process.env.NODE_ENV = 'production';
        process.env.SMTP_TLS_MODE = mode;

        const result = await send();

        expect(result).toBe(true);
      },
    );
  });

  describe('sendTestMail', () => {
    it('sends a fixed test subject/body to the given address', async () => {
      repository.findOne?.mockResolvedValue(null);
      sendMailMock.mockResolvedValue(undefined);

      const result = await service.sendTestMail('admin@example.com');

      expect(result).toBe(true);
      expect(sendMailMock).toHaveBeenCalledWith(
        expect.objectContaining({ to: 'admin@example.com' }),
      );
    });
  });
});

import { MigrationInterface, QueryRunner } from 'typeorm';

export class MailConfigReplaceSecureWithTlsMode1791900000000
  implements MigrationInterface
{
  public name = 'MailConfigReplaceSecureWithTlsMode1791900000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "mail_config"
            ADD COLUMN "tls_mode" VARCHAR NOT NULL DEFAULT 'starttls',
            ADD CONSTRAINT "CHK_mail_config_tls_mode" CHECK ("tls_mode" IN ('implicit', 'starttls', 'none'))
        `);
    // secure=false already tried STARTTLS (nodemailer's opportunistic default), so it maps to
    // the now mandatory variant; secure=true on 587 never worked (587 speaks STARTTLS), so it does too
    await queryRunner.query(`
            UPDATE "mail_config"
            SET "tls_mode" = CASE WHEN "secure" AND "port" <> 587 THEN 'implicit' ELSE 'starttls' END
        `);
    await queryRunner.query(`
            ALTER TABLE "mail_config"
            ALTER COLUMN "tls_mode" DROP DEFAULT,
            DROP COLUMN "secure"
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "mail_config"
            ADD COLUMN "secure" boolean NOT NULL DEFAULT false
        `);
    await queryRunner.query(`
            UPDATE "mail_config" SET "secure" = ("tls_mode" = 'implicit')
        `);
    await queryRunner.query(`
            ALTER TABLE "mail_config"
            DROP CONSTRAINT "CHK_mail_config_tls_mode",
            DROP COLUMN "tls_mode"
        `);
  }
}

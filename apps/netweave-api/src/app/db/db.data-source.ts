import dotenv from 'dotenv';
import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Invitation } from '../invitations/invitation.entity';
import { LlmConfig } from '../llm-config/llm-config.entity';
import { MailConfig } from '../mail/mail-config.entity';
import { MatchingRun } from '../matchings/matching-run.entity';
import { Matching } from '../matchings/matching.entity';
import { MemberCultureWeight } from '../members/member-culture-weight.entity';
import { MemberResourceRequirement } from '../members/member-resource-requirement.entity';
import { Member } from '../members/member.entity';
import { MemberUpdateReminder } from '../members/update-reminders/member-update-reminder.entity';
import { MemberViewOfEnvironmentAnswer } from '../members/member-view-of-environment-answer.entity';
import { UserEmailWhitelist } from '../user-email-whitelists/user-email-whitelist.entity';
import { User } from '../users/user.entity';
import { Migrations } from './db.migrations';

// necessary to load env vars here for typeorm CLI: `npm run typeorm migration:generate -- -d ./apps/netweave-api/src/app/db/db.data-source.ts init`
// e2e must not fall back to .env, it would connect to the local development database
const isE2e = process.env.NODE_ENV === 'e2e.api';
dotenv.config({ path: isE2e ? '.env.e2e.api' : '.env', override: isE2e });

export default new DataSource({
  // main
  type: 'postgres',
  host: process.env.DB_HOST ?? 'localhost',
  port: Number(process.env.DB_PORT ?? 5432),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DB,

  // we need to specify entities here for typeorm CLI, otherwise (when using autoLoadEntities: true) it won't find them and won't generate migrations
  entities: [
    Invitation,
    LlmConfig,
    MailConfig,
    Matching,
    MatchingRun,
    Member,
    MemberCultureWeight,
    MemberResourceRequirement,
    MemberUpdateReminder,
    MemberViewOfEnvironmentAnswer,
    User,
    UserEmailWhitelist,
  ],

  // migrations
  synchronize: false,
  migrations: Migrations,
  migrationsRun: true,
  migrationsTableName: 'migrations',
  migrationsTransactionMode: 'all',

  // etc
  logging: false,
  subscribers: [],
});

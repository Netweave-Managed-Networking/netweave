# Netweave

## About

See our [Glossary](./GLOSSARY.md) or [Use Case Diagram](./docs/use-case-diagram.puml)

## How to get started

Run Netweave locally from source ([2A.](#2a-recommended-run-from-source)). It uses Angular's development server with live reload, and Docker only for the local database and Mailpit.\
`docker-compose.yml` ([2B.](#2b-run-with-docker-compose)) is the server deployment file and not meant for local use.

### 1. Shared setup

1. Install Node.js (24.15 or newer 24.x) and npm, then install the project
   dependencies from the repository root (this also installs the pre-commit
   hook, see [Check the repo](#check-the-repo)):

   ```sh
   npm ci
   ```

2. Create the local environment file:

   ```sh
   cp .env.example .env
   ```

3. Fill in the values in `.env`; `.env.example` documents every variable. At
   minimum, configure the PostgreSQL connection, `JWT_SECRET`, and the mail
   settings. Set `SEND_MAIL_ACTIVATED=false` when you do not want the
   application to send mail during local development.

4. Only whitelisted emails can register. On a fresh instance, set
   `OWNER_EMAIL` (e.g. `you@example.com`) so the owner can register as admin.
   More emails and domains, each with an optional role, can then be allowed
   from the settings page or via `REGISTRATION_WHITELIST`. New users get the
   role `viewer` unless their whitelist entry says otherwise.

   The owner is the one account per instance that no other account can remove
   or change the role of. To transfer the ownership, set `OWNER_EMAIL` to
   another registered account and restart the api. Without `OWNER_EMAIL`, the
   first admin to verify their email becomes the owner.

<br />

### 2A. Recommended: run from source

This workflow needs Docker for the local database and Mailpit. Start both:

```sh
  docker compose -f docker-compose.local.yml up -d
```

The database uses the credentials from `.env` (`DB_USER`, `DB_PASSWORD`, `DB_DB`) and listens on `localhost:5432`.\
`docker compose -f docker-compose.local.yml down -v` deletes it for a fresh start.

Start the frontend and API together:

```sh
  npm run serve
```

Then open [http://localhost:4200](http://localhost:4200). Nx starts the API as
a dependency of the web development server. The API listens at
[http://localhost:3000/api](http://localhost:3000/api), and the Angular proxy
forwards browser requests under `/api` to it.

The API runs pending migrations when it starts (`synchronize: false`,
`migrationsRun: true`), so the database must be reachable before running
`npm run serve`.

#### Local mail testing (Mailpit)

Set `SEND_MAIL_ACTIVATED=true`, `SMTP_HOST=localhost`, `SMTP_PORT=1025`
and `SMTP_TLS_MODE=none` in `.env`, and leave `SMTP_USER` and `SMTP_PASSWORD`
empty. Caught mail is shown at [http://localhost:8025](http://localhost:8025).
The mail transport can also be changed at runtime on the "Mail-Einstellungen"
admin page; that override is stored in the database and survives a restart.

Mailpit is started together with the database (see [2A. Recommended: run from source](#2a-recommended-run-from-source)).

<br />

### 2B. Run with Docker Compose

- `docker-compose.yml` is the server deployment file for one instance (see [Self-hosting tips](./docs/self-hosting.md)).
- It starts PostgreSQL, the API and the server-rendered web app from prebuilt images, selected by `IMAGE_TAG`, instead of building the checked-out code.
- It publishes no web port; the separate Caddy proxy (`proxy/docker-compose.yml`) serves it, so it is not meant for local use.
- For local development use [2A. Recommended: run from source](#2a-recommended-run-from-source).

<br /><br />

## Software

This workspace uses [Nx](https://nx.dev) to manage the applications and
libraries.

To explore the project graph, run:

```sh
  npm run nx graph
```

To inspect the available targets for either application, run:

```sh
  npm run nx show project netweave-web
  npm run nx show project netweave-api
```

<br />

### Check the repo

To run lint, typecheck and unit tests for all projects (e2e tests are not
included), run:

```sh
  npm run check
```

CI runs the same command on every pull request. A pre-commit hook formats
staged files with Prettier and runs the same checks for the projects your
change affects.

<br />

### Branches

- `develop` is the default branch, `main` is the release branch. `main` only receives releases and hotfixes.
- Merge every pull request with "Create a merge commit". Squash and rebase merges create new commit hashes, so `main` and `develop` would diverge.
- Never force-push `develop` or `main`.

**Features:** branch off `develop`, run `git rebase origin/develop`, then open a pull request into `develop`.

**Releases:** open a pull request from `develop` into `main`.

**Hotfixes** always need to branch off `main` and are then merged into both `main` and `develop`:

1. Branch off `main`. Rebasing on `origin/main` is fine until the first merge, but not afterwards.
2. Open a pull request into `main` and merge it. GitHub then deletes the remote branch; keep your local one.
3. If the fix conflicts with `develop`, run `git merge origin/develop` on the hotfix branch and resolve the conflicts. Never do this before step 2, otherwise unreleased work ends up in `main`.
4. Push the hotfix branch again, open a pull request into `develop` and merge it.

<br />

### Add Projects

Use Nx generators to create new libraries, components, services, ...:

```sh
  npm run nx g @nx/angular:library mylib
  npm run nx g c apps/netweave-web/src/app/components/.../name
```

Use `npm run nx list` to see installed plugins and
`npm run nx list <plugin-name>` to see their generators.

<br />

### Change Database

Use migrations when changing the database schema:

1. Change the relevant entity.
2. Generate a migration, giving it a descriptive name:

   ```sh
   npm run mig:generate -- members-rename-column-age
   ```

   Generated migrations are placed under
   `apps/netweave-api/src/app/db/migrations/`.

3. Import the migration in `apps/netweave-api/src/app/db/db.migrations.ts`.
4. Inspect and run pending migrations against the database configured in
   `.env`:

   ```sh
   npm run mig:show
   npm run mig:run
   ```

<br />

### Seed test data

Wipes all members, invitations, matchings and update reminders and refills them from the JSON files in `apps/netweave-api/src/app/db/seed/data/` (one file per member, format: `test-member.interface.ts`). Users, whitelist and mail settings are kept.

```sh
npm run db:seed
```

Requires `DB_SEED_ALLOWED=true` in `.env` and at least one registered admin, who becomes the inviter of all seeded members.

<br /><br />

## Self-hosting

See the [self-hosting tips](./docs/self-hosting.md) for one possible way to run Netweave on a server.

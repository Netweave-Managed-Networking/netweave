# Self-hosting tips

One possible way to run Netweave on a server: one or more instances with Docker Compose behind a shared Caddy proxy. Other setups work too. All names, domains and paths are examples.

## Overview

- [`docker-compose.yml`](../docker-compose.yml) runs one instance: PostgreSQL, the API and the server-rendered web app.
- [`proxy/`](../proxy) runs one Caddy proxy for all instances. It is the only part that publishes ports 80 and 443.

```mermaid
flowchart LR
  B["Browser"] -->|"HTTPS (80 redirects)"| C["Caddy"]
  C -->|"url: /api*"| A["example-api<br/>NestJS :3000"]
  C -->|"url: /"| W["example-web<br/>Angular SSR :4000"]
  W -.->|"SSR: /api via public URL"| C
  A --> D[("db<br/>:5432")]
```

The Compose project is called `netweave-<INSTANCE_NAME>`. `api` and `web` join the shared network `netweave-proxy` as `<INSTANCE_NAME>-api` and `<INSTANCE_NAME>-web`; `db` is only reachable inside the instance and, for SSH tunnels, on `127.0.0.1:<DB_PUBLISHED_PORT>`.

Start order: db healthy → api healthy → web.

## Images

`docker-compose.yml` uses the images `netweave-api` and `netweave-web` with the tag from `IMAGE_TAG`. If you can't pull them, build them from the repository root with a tag of your choice:

```sh
docker build -f apps/netweave-api/Dockerfile -t ghcr.io/netweave-managed-networking/netweave-api:local .
docker build -f apps/netweave-web/Dockerfile -t ghcr.io/netweave-managed-networking/netweave-web:local .
```

## Set up the proxy

Once per server:

```sh
docker network create netweave-proxy
docker compose -f proxy/docker-compose.yml up -d
```

Caddy requests and renews a Let's Encrypt certificate for every domain in a site file. The domain must already point to the server, and ports 80 and 443 must be reachable. Certificates live in the volume `proxy_caddy-data`; keep it.

## Add an instance

1. **DNS.** Point the domain, e.g. `netweave.example.com`, to the server.

2. **Instance directory.** Create a directory with a copy of `docker-compose.yml` and a `.env` based on `.env.example`, which documents every variable. Restrict the `.env` with `chmod 600`. Worth checking:
   - `INSTANCE_NAME`: unique per server; lowercase letters, digits and hyphens. Changing it later changes the volume name, so the instance would start with an empty database.
   - `IMAGE_TAG`: the image tag to run
   - `DB_PUBLISHED_PORT`: unique per server
   - `DB_HOST=db` and `DB_PORT=5432`
   - `DB_USER`, `DB_DB` and `DB_PASSWORD` (e.g. from `openssl rand -hex 24`). Postgres only applies them on the first start of an empty volume.
   - `JWT_SECRET`: new for each instance, e.g. from `openssl rand -base64 48`
   - `WEB_APP_URL`: the public URL, e.g. `https://netweave.example.com`. The web app only answers requests for this host.
   - `OWNER_EMAIL`: the owner, who can then register as admin
   - `SEND_MAIL_ACTIVATED` and the SMTP settings; production only sends encrypted mail (see [ADR-0003](./adr/0003-smtp-encryption-as-tls-mode.md))
   - `LLM_PROVIDER`: empty means no LLM costs

3. **Site file.** Copy `proxy/site.example.caddyfile` to `proxy/caddy/sites/<INSTANCE_NAME>.caddyfile` and fill in the domain and `INSTANCE_NAME`.

4. **Start.** In the instance directory, then for the proxy:

   ```sh
   docker compose up -d
   docker compose -f <path-to>/proxy/docker-compose.yml exec caddy caddy reload --config /etc/caddy/Caddyfile
   ```

   The API runs pending migrations on startup, so an empty database needs no manual steps.

5. **Check.** `docker compose ps` shows `api`, `web` and `db` running, the domain loads with a valid certificate, and the owner can register.

## Day-to-day commands

In the instance directory:

```sh
docker compose logs -f api

# apply a changed .env
docker compose up -d --force-recreate

# update to the current images of IMAGE_TAG
docker compose pull && docker compose up -d
```

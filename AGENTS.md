## Repo health

`npm run check` is the health gate (lint, typecheck, unit tests, all projects). Get it green before calling a change done; CI runs the same command.

Web tests: treat a run that logs `Uncaught Exception` or `Unhandled Errors` as red even when it exits 0. The Angular unit-test builder ignores errors thrown inside `subscribe`, so capture emitted values and assert after `req.flush(...)`.

## Branches

`develop` is the default branch: branch off it and open PRs into it. `main` is the release branch and only receives release PRs from `develop` and hotfixes.

Hotfixes: always branch off `main`, never `develop`, and open two PRs from the same branch, one into `main` and one into `develop`. Use merge commits, `main` first. Never merge `develop` into the hotfix branch before it is in `main`; that would release unreleased work.

## Agent skills

### Issue tracker

GitHub Issues on `Netweave-Managed-Networking/netweave`, via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: German glossary at `GLOSSARY.md`, ADRs in `docs/adr/`. See `docs/agents/domain.md`.

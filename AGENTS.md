## Repo health

`npm run check` is the health gate (lint, typecheck, unit tests, all projects). Get it green before calling a change done; CI runs the same command.

Web tests: treat a run that logs `Uncaught Exception` or `Unhandled Errors` as red even when it exits 0. The Angular unit-test builder ignores errors thrown inside `subscribe`, so capture emitted values and assert after `req.flush(...)`.

## Branches

`develop` is the default branch: branch off it, rebase on `origin/develop`, and open PRs into it. `main` is the release branch and only receives release PRs from `develop` and hotfixes.

Merge every PR with a merge commit, never squash or rebase, so `main` and `develop` keep the same commit hashes. Never force-push either branch.

Hotfixes: always branch off `main`, never `develop`. PR into `main` first. Once that is merged, push the same branch again and PR it into `develop`. Resolve conflicts by merging `origin/develop` into the hotfix branch, but only after the `main` merge; earlier would release unreleased work. Don't rebase the branch after the `main` merge.

## Agent skills

### Issue tracker

GitHub Issues on `Netweave-Managed-Networking/netweave`, via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: German glossary at `GLOSSARY.md`, ADRs in `docs/adr/`. See `docs/agents/domain.md`.

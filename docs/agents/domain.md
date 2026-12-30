# Domain Docs

How the engineering skills should consume this repo's domain documentation when exploring the codebase.

## Before exploring, read these

- **`GLOSSARY.md`** at the repo root: the domain glossary (German).
- **`docs/adr/`**: read ADRs that touch the area you're about to work in.

If any of these files don't exist, **proceed silently**. The `/domain-modeling` skill creates them lazily when terms or decisions actually get resolved.

## Software only

This public repo describes the open-source software. Keep out facts about a specific installation or organisation: servers, domains, providers, customers, projects, team. Hosting advice is fine as a tip (`docs/self-hosting.md`), with example values.

Test: would someone else running Netweave find the sentence false? Then it doesn't belong here.

## The glossary is under review

The glossary is under review. Where it disagrees with the code, flag the conflict; don't silently follow either side.

## Languages

- **Code and identifiers and README are English.**
- **ADRs are English** (title, body, file name), even where older ones are still German.
- **App UI and glossary are German.**
- Each glossary term has (or will get) an English code name. Use that code name in code, and the German term in UI copy and in the glossary. If a term has no English code name yet, flag it rather than inventing one silently.

## File structure

Single-context repo:

```
/
├── GLOSSARY.md
├── docs/adr/
├── apps/
└── libs/
```

## Use the glossary's vocabulary

When your output names a domain concept (in an issue title, a refactor proposal, a hypothesis, a test name), use the term as defined in `GLOSSARY.md` (German in prose, its English code name in code). Don't drift to synonyms the glossary explicitly avoids.

If the concept you need isn't in the glossary yet, that's a signal: either you're inventing language the project doesn't use (reconsider) or there's a real gap (note it for `/domain-modeling`).

## Flag ADR conflicts

If your output contradicts an existing ADR, surface it explicitly rather than silently overriding:

> _Contradicts ADR-0007 (…), but worth reopening because…_

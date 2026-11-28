## Why

A work follows its repository's latest release. AIGW tagged v0.13.0 on 2026-11-29 at 00:57; the AIGW Client work pins
v0.12.0. The other five works already pin their latest.

## What Changes

- The AIGW Client work pins v0.13.0 in both languages, with every shifted citation moved and the three touched ones
  reread and given their range at the new tag; the one file new in scope falls to the part that owns its directory.
- What the work says agrees with v0.13.0 where it speaks of what the release changed: Codex's model picker lists the
  selected model and, for each other family, the first model on Codex's protocol, each with its declared context
  window, leaves out a model that the catalog cannot describe, and hides the rest of the table.
- Its history takes v0.13.0, and its README, term table and scope name the new pin. `CHANGELOG.md` records the move.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `archpub check --repo` verifies every citation at the new pin, and the input check already requires a README
and term table that name the work's pinned revision.

## Impact

`publications/aigw-client/`: the models, the guide with its timeline, the README and the term table; `CHANGELOG.md`.
The described repository is unchanged.

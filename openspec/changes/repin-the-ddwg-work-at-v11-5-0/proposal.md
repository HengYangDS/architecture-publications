# Proposal: Re-pin the DDWG work at v11.5.0

## Why

A work follows its repository's latest release. The Data Department Work Guidelines released
v11.5.0 on 2026-12-31 while this work pins v11.4.0 (`83dfcf85`). v11.5.0 states when an edition
is cut, how GitHub's protected branches accept a push and that a Forge read that got no answer
is repeated, adds one rule to `openspec/config.yaml` about a Change's own relative links, and
records the consumer and request registers.

## What Changes

- The DDWG work pins v11.5.0 (`bd2b9588c3667c83b0e38975032c26a3bbe1730d`) in both languages:
  every citation the release moved or shifted is moved and every touched one reread.
- The guide states the new release-cadence rule and the corrected land-and-publish text where
  the claims change; the history gains the 11.5.0 event.
- `CHANGELOG.md` `Unreleased` records the re-pin.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `archpub check --repo` verifies every citation at the new pin.

## Impact

`publications/ddwg/`: the models, the guides with their timeline files, the README and the
term table; `CHANGELOG.md`. The described repository is unchanged.

# Proposal: Re-pin the DDWG work at v11.6.0

## Why

A work follows its repository's latest release. The Data Department Work Guidelines released
v11.6.0 on 2027-01-01 while this work pins v11.5.0 (`bd2b9588`). v11.6.0 turns the land,
runner and download-retirement guides into sections and cites them by anchor; states the
per-peer proposal-ref retirement, the GitHub `unacquired` observation and how long
`build/evidence/` stays; adds `ethos status --json` to the ETHOS release steps and one table
of interim holds to the request register; and records Requests 25 to 27 as answered.

## What Changes

- The DDWG work pins v11.6.0 (`4fadfb5d29f52c24dcce1b722654053936c395f3`) in both languages:
  every citation the release shifted is moved and every touched one reread.
- The guide states the new rules and the history gains the 11.6.0 event.
- `CHANGELOG.md` `Unreleased` records the re-pin.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `archpub check --repo` verifies every citation at the new pin.

## Impact

`publications/ddwg/`: the models, the guides with their timeline files, the README and the
term table; `CHANGELOG.md`. The described repository is unchanged.

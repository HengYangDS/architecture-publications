# Proposal: Re-pin the Film Kit work at v0.58.0

## Why

A work follows its repository's latest release. Film Kit released v0.58.0 on 2026-12-30 while
this work pins v0.57.0 (`503cfe84`). v0.58.0 lets a film declare `[text_review] required = true`
and refuses an edition's narration, before any model loads, unless `content/review/text-review.json`
holds a `pass` entry for the script's current SHA-256.

## What Changes

- The Film Kit work pins v0.58.0 (`c2c28d18e3220421fc743faea6c14395ac43f925`) in both languages:
  every citation the release shifted is moved and every touched one reread.
- The model and the guides describe the text review gate the release adds; the history counts up to
  0.58.0 and its timeline gains the new event.
- `CHANGELOG.md` `Unreleased` records the re-pin.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `archpub check --repo` verifies every citation at the new pin.

## Impact

`publications/filmkit/`: the models, the guides with their timeline files, the README and the
term table; `CHANGELOG.md`. The described repository is unchanged.

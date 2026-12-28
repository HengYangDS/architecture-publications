# Proposal: Re-pin the Film Kit work at v0.55.0

## Why

A work follows its repository's latest release. Film Kit released v0.54.0 on 2026-12-27 and v0.55.0
on 2026-12-28 while this work pins v0.53.0 (`df2e7f6d2c`). v0.54.0 draws again only the groups of
frames whose inputs changed and drops time and absolute paths from the render receipt; v0.55.0 makes
each edition declare `content/<code>/picture.json` with its picture words and caption size, changes
`filmkit/timeline.js` to export `film` and `word(id)`, runs the proof's static gates from
`mise run check`, and moves the ETHOS pin to 0.3.0-beta.3.

## What Changes

- The Film Kit work pins v0.55.0 (`d0de51dcd9108d20b4e9c8b45758b888b6f059eb`) in both languages: every
  citation the release shifted is moved, every touched one reread, the claims the release made false
  corrected, the files it added owned and the files it deleted settled.
- The model, the guides with their figure and timeline files, the README and the term table describe
  the engine as released at v0.55.0; the history counts up to 0.55.0 and its timeline gains the new
  events.
- `CHANGELOG.md` `Unreleased` records the re-pin.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `archpub check --repo` verifies every citation at the new pin.

## Impact

`publications/filmkit/`: the models, the guides with their figures and timeline files, the README and
the term table; `CHANGELOG.md`. The described repository is unchanged.

## Why

The term table's source check, `tools/verification/concepts-sources.mjs`, accepts only a 40-hex commit as a
work's pin. The input check, the custody record and Architecture Publisher's model schema accept a full commit
of either 40 or 64 lower-case hex characters, so a work whose described repository uses SHA-256 object names
passes `npm test` and is refused by `npm run check:concepts` as "pins no full revision".

## What Changes

- `tools/verification/concepts-sources.mjs`: the pin's pattern accepts a 40- or 64-hex commit, as
  `tools/verification/publication-inputs.mjs` already does.
- `tests/concepts-sources.test.mjs`: a work pinned by a 64-hex revision is checked against the checkout, whose
  lack of that commit is named with the full revision, instead of being refused as an incomplete pin.
- `CHANGELOG.md` `[Unreleased]` gains a bullet saying the term table's source check accepts a work's pin as a 40-
  or 64-hex commit, as the input check and custody record already do, so a work whose described repository uses
  SHA-256 object names is no longer refused as "pins no full revision".

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None: the `publication-inputs` specification already asks for a full commit revision, and the input check reads
that as 40 or 64 hex characters.

## Impact

`tools/verification/concepts-sources.mjs`, `tests/concepts-sources.test.mjs`, `CHANGELOG.md`. The works, the
described repositories and the input check are unchanged.

Queue: maintenance.

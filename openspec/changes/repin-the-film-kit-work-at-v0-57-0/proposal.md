# Proposal: Re-pin the Film Kit work at v0.57.0

## Why

A work follows its repository's latest release. Film Kit released v0.55.1, v0.56.0 and v0.57.0 on
2026-12-29 while this work pins v0.55.0 (`d0de51dc`). v0.55.1 makes the headless picture tools
read the edition's picture values from the file `FILMKIT_PICTURE` names and binds them in the
caption proof and the gate record; v0.56.0 adds the declared `[picture] chapter_hold` and the
`chapter-pause` check; v0.57.0 lets a film declare a language the engine does not hold in
`languages/<code>.toml`, declares the repository's Ruff settings and runs three repository-convention
tests in `mise run check`.

## What Changes

- The Film Kit work pins v0.57.0 (`503cfe84c81d08098505942fbfd9eeb615c458f7`) in both languages:
  every citation the release shifted is moved and every touched one reread.
- The model and the guides describe the engine as released at v0.57.0, with the chapter hold and
  its check, the film's own language declarations and the picture values the proof and the gate
  record bind; the history counts up to 0.57.0 and its timeline gains the three new events.
- `CHANGELOG.md` `Unreleased` records the re-pin.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `archpub check --repo` verifies every citation at the new pin.

## Impact

`publications/filmkit/`: the models, the guides with their timeline files, the README and the
term table; `CHANGELOG.md`. The described repository is unchanged.

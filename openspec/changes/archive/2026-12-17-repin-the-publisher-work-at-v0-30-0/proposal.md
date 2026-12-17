## Why

A work follows its repository's latest release. Architecture Publisher released v0.30.0 on 2026-12-17, after the
re-pin of the six works took this one at v0.29.0. v0.30.0 refuses, with `--repo`, a guide's citation whose range is
not lines of its file at the pin (`guide_range_missing`), where the work's source says that nothing checks the range
beyond its existence, and it binds each file's line count. So the work describes a range check its repository no
longer performs and cites text that has changed. The term table also names files that moved to `src/plates/` at
v0.29.0.

## What Changes

- The Architecture Publisher work pins v0.30.0 in both languages: the 32 citations the release shifted are moved,
  and the two it touched are reread.
- The page steps say that, with `--repo`, a cited range that is not lines of its file at the pin is refused with
  `guide_range_missing`, and the re-pin callout states what the build checks: that a cited range lies within its
  file.
- The history counts the twenty-nine releases up to 0.30.0, and its timeline gains 0.30.0.
- The term table's source column names the files at v0.30.0, including those the 0.29.0 rename moved to
  `src/plates/`, `src/facts/plates.mjs` and `src/model/palette.mjs`; the README's duplicated phrase is fixed.
- Its README, term table, guide answer line and scope name the new pin, and `CHANGELOG.md`'s record of the re-pins
  names v0.30.0.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `archpub check --repo` verifies every citation at the new pin.

## Impact

`publications/architecture-publisher/`: the models, the guides with their timeline files, the README and the term
table; `CHANGELOG.md`. The described repository is unchanged.

Queue: maintenance.

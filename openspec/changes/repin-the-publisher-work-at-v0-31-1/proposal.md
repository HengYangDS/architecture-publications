## Why

A work follows its repository's latest release. Architecture Publisher released 0.31.1 on 2026-12-27 (0.31.0
was cut from `7ee2970d`, its tag failed CI and was never published, so the fix went out as 0.31.1 from
`b93a53e7`), while this work pins v0.30.0 (`6163167a`). The release rebuilt the page, the plates' figure grid
and the delivery layout, added page styles and new pages, and retired compositions and the `signature` style,
so the work describes a publisher that no longer exists in that shape and cites text that has changed.

## What Changes

- The Architecture Publisher work pins v0.31.1 in both languages: every citation the release shifted is moved
  to its new range, every touched one is reread, the claims the release made false are corrected, the files it
  added are owned and the files it deleted are settled.
- The model, the guides with their timeline files, the README and the term table describe the publisher as
  released at v0.31.1; the history counts the releases up to 0.31.1 and its timeline gains 0.31.0 and 0.31.1.
- `CHANGELOG.md` `Unreleased` records the re-pin.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `archpub check --repo` verifies every citation at the new pin.

## Impact

`publications/architecture-publisher/`: the models, the guides with their figures and timeline files, the
README and the term table; `CHANGELOG.md`. The described repository is unchanged.

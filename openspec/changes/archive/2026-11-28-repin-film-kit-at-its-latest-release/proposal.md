## Why

A work follows its repository's latest release. Film Kit tagged v0.36.0 on 2026-11-28 at 22:52; the Film Kit work pins
v0.35.0. The other five works pin their latest once `repin-two-works-at-their-latest-releases` has landed.

## What Changes

- The Film Kit work pins v0.36.0 in both languages, with every shifted citation moved and the nine citations of
  `README.md` that v0.36.0 changed settled: seven given their place and range on pages under `docs/`, two kept at
  their new lines of the README.
- The six `docs/` pages new in scope are left to the documentation, as the work's limits already say and as it treats
  `README.md`; the guide cites them.
- The work says that `filmkit supply` runs before a build, which v0.36.0 states; its term table names, for nine terms,
  a file that uses each instead of `README.md`, which did not.
- Its history says why v0.36.0 stays off the timeline. `CHANGELOG.md` records the move.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `archpub check --repo` verifies every citation at the new pin, and the input check already requires a README
and term table that name the work's pinned revision.

## Impact

`publications/filmkit/`: the models, the guide with its context diagram, the README and the term table;
`CHANGELOG.md`. The described repository is unchanged.

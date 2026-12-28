# Publish version 0.3.1

## Why

Since v0.3.0 on 2026-12-26 the repository has moved the ETHOS pin to 0.3.0-beta.3, re-pinned the
Architecture Publisher work at v0.31.1 and cleared its two author-fixable plate warnings, pinned the
works at Architecture Publisher 0.31.1, upgraded the mise lockfile to format version 5, and re-pinned
the Data Department Work Guidelines work at the rewritten commit `983a4a69`. The changelog's Unreleased
section holds all of it, and `VERSION` still reads 0.3.0. The owner asked for a release on 2026-12-28.

## What Changes

- `VERSION` becomes 0.3.1.
- The changelog's Unreleased entries move under `## [0.3.1] - 2026-12-28`, and an empty Unreleased
  heading stays above that section for the work that follows.

Nothing else changes: no model, guide, check or description.

## Capabilities

### New Capabilities

None. No capability is introduced.

### Modified Capabilities

None. A version name and a changelog heading are not requirements.

## Impact

`VERSION` and `CHANGELOG.md` alone. `CHANGELOG.md` gains no `[Unreleased]` bullet: the change moves the
entries that section holds under the dated release heading and leaves the Unreleased heading empty
above them.

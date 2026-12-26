# Publish version 0.3.0

## Why

Since v0.2.0 on 2026-12-15 the repository has re-pinned five works to their repositories' newest releases, shortened
the kind words, part names and relation lines the drawing sheet's fixed columns refuse, moved the ETHOS toolchain to
0.2.0, and changed the input checks. The changelog's Unreleased section holds all of it, and `VERSION` still reads
0.2.0. The owner asked for a release on 2026-12-26: the works and the inputs changed, which changes what this
repository offers.

## What Changes

- `VERSION` becomes 0.3.0.
- The changelog's Unreleased entries move under `## [0.3.0] - 2026-12-26`, and an empty Unreleased heading stays
  above that section for the work that follows.

Nothing else changes: no model, guide, check or description.

## Capabilities

### New Capabilities

None. No capability is introduced.

### Modified Capabilities

None. A version name and a changelog heading are not requirements.

## Impact

`VERSION` and `CHANGELOG.md` alone. `CHANGELOG.md` gains no `[Unreleased]` bullet: the change moves the entries that
section holds under the dated release heading and leaves the Unreleased heading empty above them.

## Why

The root README still tells a reader the works are built with Architecture Publisher 0.29.0. On
2026-12-17 the publisher work moved to v0.30.0 and the other five works are unchanged since, so the
release the works are built with is 0.30.0; the README's sentence dates from 2026-12-15, when the
models moved to format version 5, and the re-pin to 0.30.0 did not touch it.

## What Changes

- The README's "Building and publishing" paragraph names 0.30.0 where it names the release the works
  are built with and the release Mise runs by name.
- Record the correction under Fixed in the Changelog's Unreleased section.

Out of scope: the works, their pins and the input checks.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. A documentation correction only, so `.openspec.yaml` sets `skip_specs: true`.

## Impact

`README.md` and `CHANGELOG.md`. `tasks.md` is the sole progress ledger.

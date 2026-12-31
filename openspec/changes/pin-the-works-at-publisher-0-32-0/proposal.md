# Proposal: Pin the works at Architecture Publisher 0.32.0

## Why

Architecture Publisher released 0.32.0 on 2026-12-30. The root README still names 0.31.1 as the
release the works are built with and the release Mise runs by name. All six works, in both
languages, pass `archpub check --repo` under 0.32.0 with the same ownership, verified sources and
strict writing as under 0.31.1.

## What Changes

- The README's "Building and publishing" paragraph names 0.32.0 as the release the works are built
  with and as the release Mise runs by name in its `mise exec` example.
- Record the move under `Changed` in the Changelog's `Unreleased` section.

Out of scope: the works, their pins to the repositories they describe, and the input checks.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. A documentation change only, so `.openspec.yaml` sets `skip_specs: true`.

## Impact

`README.md` and `CHANGELOG.md`. No model or check changes.

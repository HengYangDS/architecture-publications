## Why

Architecture Publisher released 0.31.1 on 2026-12-27: 0.31.0 was cut from `7ee2970d` and its tag
`v0.31.0` was pushed before CI failed on the desktop reading floor, so the fix landed as 0.31.1 from
`b93a53e7`, and 0.31.0 was never published on any channel. The root README still names 0.30.0 as the
release the works are built with, and the works' deliveries record the publisher version they were
built with.

## What Changes

- The README's "Building and publishing" paragraph names 0.31.1 as the release the works are built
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

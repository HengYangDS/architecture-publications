# Proposal: Upgrade the mise lockfile format

## Why

`.config/mise/mise.lock` uses lockfile format version 3. `mise lock --dry-run` on 2026-12-28
reported every entry unchanged and warned that `mise lock --upgrade` would rewrite the file in the
newest format, which adds request bindings, dependency-graph sidecars, packslip repository IDs and
npm source repositories. The owner asked for that upgrade.

## What Changes

- Run native `mise lock --upgrade` and commit the rewritten `.config/mise/mise.lock`; the locked
  tool versions and checksums stay as they are.
- Record the format upgrade under `Unreleased` in `CHANGELOG.md`.

**BREAKING**: none. No tool version, pin or product behavior changes.

Out of scope: any tool or pin change; the Lane's retirement, which follows landing.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The lockfile is supply configuration; `.openspec.yaml` sets `skip_specs: true`.

## Impact

`.config/mise/mise.lock`, `CHANGELOG.md`.

## Why

ETHOS published 0.2.0-beta.16 on 2026-12-17, and its changelog names 0.2.0-beta.14 among the releases
it upgrades from. This repository's toolchain still declares ETHOS 0.2.0-beta.14 through
`"github:HengYangDS/ethos"` in `.config/mise/config.toml`, and `.config/mise/mise.lock` pins that
release's three platform archives. The works were re-pinned to v0.2.0-beta.16 in
`repin-the-ethos-work-at-v0-2-0-beta-16`; this Change moves the repository's own toolchain, which
runs its checks and proof, to the same release.

## What Changes

- Declare `"github:HengYangDS/ethos" = "0.2.0-beta.16"` in `.config/mise/config.toml`.
- Re-lock with native `mise lock`, so `.config/mise/mise.lock` pins the three archives of
  0.2.0-beta.16, each from its release with its checksum and provenance.
- Record the move under Changed in the Changelog's Unreleased section.

Out of scope: the works, their pins and the input checks; the hosted GitHub job's Mise release in
`.github/workflows/ci.yml`; the Mise floor `min_version`.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The governing runtime moves; no repository capability's behavior or contract changes, so
`.openspec.yaml` sets `skip_specs: true`.

## Impact

`.config/mise/config.toml`, `.config/mise/mise.lock` and `CHANGELOG.md`. `tasks.md` is the sole
progress ledger.

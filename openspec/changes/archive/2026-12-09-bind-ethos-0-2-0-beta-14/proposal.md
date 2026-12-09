## Why

On 9 December 2026 the department head asked every ETHOS-governed repository still behind
0.2.0-beta.14 to rebind to it, one repository per Change. This repository declares ETHOS
0.2.0-beta.12 in `.config/mise/config.toml` and `.config/mise/mise.lock` pins that release's three
platform archives. ETHOS published 0.2.0-beta.14 on 7 December 2026 at 06:06 UTC.

## What Changes

- Declare `[tools."http:ethos"]` as 0.2.0-beta.14, with the release's three platform rows
  `linux-arm64`, `linux-x64` and `macos-arm64`, each naming its archive URL and its SHA-256
  checksum.
- Re-lock with native `mise lock`, so `.config/mise/mise.lock` pins the three archives of
  0.2.0-beta.14.
- Record the move under Changed in the Changelog's Unreleased section.

Out of scope: the works, their pins and the input checks, the hosted GitHub job's Mise release in
`.config/ci/verification.toml`, the Mise floor `min_version`, and the GitLab guest's Mise.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The governing runtime moves; no repository capability's behavior or contract changes, so
`.openspec.yaml` sets `skip_specs: true`.

## Impact

`.config/mise/config.toml`, `.config/mise/mise.lock` and `CHANGELOG.md`. `tasks.md` is the sole
progress ledger.

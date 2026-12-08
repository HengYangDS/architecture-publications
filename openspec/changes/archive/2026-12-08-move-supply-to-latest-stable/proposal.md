## Why

On 8 December 2026 the owner asked that every repository ETHOS governs move its third-party supply
to the latest stable release, under the 24-hour release age each resolver already holds. Three of
this repository's pins trail such a release: Prettier 3.10.2 (published 3 December 2026), Node
26.14.0 (30 November 2026) and, in the hosted GitHub job, Mise 2026.12.4 (6 December 2026 at 11:05
UTC). A re-resolution of `package-lock.json` at the current pins moves nothing else.

## What Changes

- Pin Prettier 3.10.2 instead of 3.10.1 and re-resolve `package-lock.json` with npm.
- Move Node to 26.14.0 in the Mise configuration and its lock; the lock stays at version 3.
- Run the hosted GitHub job with Mise 2026.12.4 from `[supply] mise_version`, through the pipelines
  ETHOS generates.
- Record the move in the Changelog's Unreleased section.

Held, each with the condition that lifts it:

- `jdx/mise-action` keeps its commit: ETHOS's CI model names it, and it moves with the next ETHOS
  binding.
- The `ethos` tool stays at 0.2.0-beta.12: the governing runtime moves in ETHOS's own release
  wave, not in a repository's supply Change.
- Mise 2026.12.5 passes the release age at 19:23 CST on 8 December 2026, after this Change's
  resolvers ran; it moves with the next supply move.

Out of scope: the works, their pins and the checks, the Mise floor `min_version`, and the GitLab
guest's Mise.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The repository's checks and its publication behave as before, so `.openspec.yaml` sets
`skip_specs: true`.

## Impact

`package.json`, `package-lock.json`, `.config/mise/config.toml`, `.config/mise/mise.lock`,
`.config/ci/verification.toml`, the generated GitHub workflow and `CHANGELOG.md`.
`.gitlab-ci.yml` is generated again with the same bytes. `tasks.md` is the sole progress ledger.

## Why

The repository pins ETHOS 0.2.0-beta.16. ETHOS 0.2.0-beta.18 adds the Screen Surface paradigm rule: a repository
names the exact modules that may write standard output or standard error as `[screen] modules` in
`.ethos/profile.toml`, and reports `screen-output` and `structured-logging` gaps for writes outside that set.
`tools/verification/concepts-sources.mjs` prints its result with `console.log` and its errors with `console.error`,
so under 0.2.0-beta.18 the repository reports two paradigm gaps, and it is the only repository still pinned to
0.2.0-beta.16.

## What Changes

- `.config/mise/config.toml`: `"github:HengYangDS/ethos" = "0.2.0-beta.18"`; `.config/mise/mise.lock` pins that
  release's three platforms with GitHub artifact-attestation provenance.
- `.ethos/profile.toml`: `[screen] modules = ["tools/verification/concepts-sources.mjs"]` declares the one module
  that writes to the screen, so its result line and its errors are the declared screen surface.
- `CHANGELOG.md` `[Unreleased]` gains a bullet naming the pin, the lock provenance and the declared screen module.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None: no specification text changes; the paradigm declaration is configuration, not a capability.

## Impact

- The repository's ETHOS toolchain moves from 0.2.0-beta.16 to 0.2.0-beta.18; every `mise install` verifies the
  archive's GitHub artifact attestation again.
- `ethos status` reports no `screen-output` or `structured-logging` gap for `tools/verification/concepts-sources.mjs`.
- No behaviour of the verification scripts, the works or the published inputs changes.

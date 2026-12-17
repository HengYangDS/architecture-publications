## Context

See [proposal.md](proposal.md). ETHOS enters this repository as a `github:` tool whose declaration
names one release. `.config/mise/config.toml` sets `locked = true` and
`locked_verify_provenance = true`, so an install takes the resolved archive from
`.config/mise/mise.lock`, which records each platform's URL, SHA-256 checksum and provenance, and
verifies the archive's GitHub artifact attestation again. The hosted job installs the same declared
tool through Mise; nothing in the CI model names the ETHOS release itself.

## Goals / Non-Goals

**Goals:**

- The declaration, the lock and an install name 0.2.0-beta.16 and its three declared archives.
- The repository's checks pass at the moved supply, run by the moved runtime.

**Non-Goals:**

- Moving the works, their pins or the input checks; changing the hosted Mise release or the Mise
  floor.

## Decisions

1. **The declaration is the release's own, copied exactly.** The version is the one the 0.2.0-beta.16
   release publishes; `github:HengYangDS/ethos` keeps the form the earlier bind used.
2. **The lock is written by native `mise lock`.** The lock carries a resolved version, specifier,
   URL, checksum and provenance for each declared platform; hand editing cannot be trusted to
   satisfy the lock's own form.
3. **No other file moves with the version.** The hosted GitHub job takes its Mise from its own
   pin, and its ETHOS arrives from this declaration, so it does not change.

## Risks / Trade-offs

- [A wrong URL or checksum stops the move] → `mise lock`, `mise install --locked` and the hosted
  jobs all check them; a mismatch stops the Change before it lands.
- [The checks behave differently on the new runtime] → `mise run check` runs them in the lane on
  0.2.0-beta.16, and the full proof runs on the archived head.

## Migration Plan

The Change lands on `dev` in its own lane. Rollback is the revert of its commits; no stored state
changes.

## Context

See [proposal.md](proposal.md). ETHOS enters this repository as an `http:` tool whose declaration
is the release's own: a version and one archive row per declared platform. `.config/mise/config.toml`
sets `locked = true`, so an install takes the resolved archive from `.config/mise/mise.lock`, which
records each platform's URL and SHA-256 checksum. The hosted jobs install the same declared tool
through Mise; nothing in the CI model names the ETHOS release itself.

## Goals / Non-Goals

**Goals:**

- The declaration, the lock and an install name 0.2.0-beta.14 and its three declared archives.
- The repository's checks pass at the moved supply, run by the moved runtime.

**Non-Goals:**

- Moving the works, their pins or the input checks; changing the hosted Mise release, the Mise
  floor or the GitLab guest's Mise.

## Decisions

1. **The declaration is the release's own, copied exactly.** The three platform rows are the ones
   the 0.2.0-beta.14 release publishes, with the checksums it publishes. Compared: deriving the
   checksums by downloading and hashing the archives locally, which would test the network and
   nothing more; `mise lock` and `mise install --locked` verify the same values against the
   published archives.
2. **The lock is written by native `mise lock`.** The lock carries a resolved version, specifier,
   URL and checksum for each declared platform; hand editing cannot be trusted to satisfy the
   lock's own form. This follows the repository's earlier supply Change, which moved other pins the
   same way.
3. **No other file moves with the version.** The hosted GitHub job takes its Mise from
   `[supply] mise_version`, and its ETHOS arrives from this declaration; the GitLab jobs use the
   guest's own Mise. Neither names the ETHOS release, so neither changes.

## Risks / Trade-offs

- [A wrong URL or checksum stops the move] → `mise lock`, `mise install --locked` and the hosted
  jobs all check them; a mismatch stops the Change before it lands.
- [The checks behave differently on the new runtime] → `mise run check` runs them in the lane on
  0.2.0-beta.14, and the full proof runs on the archived head.

## Migration Plan

The Change lands on `dev` in its own lane. Rollback is the revert of its commits; no stored state
changes.

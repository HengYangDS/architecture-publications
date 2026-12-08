## Context

See [proposal.md](proposal.md). Each resolver holds the 24-hour release age in its own
configuration: Mise's `minimum_release_age = "24h"` and npm's `min-release-age=1` in
`.config/npm/npmrc`, which Mise's environment points npm at. Both npm development dependencies are
pinned exactly, so a newer release enters only when a pin moves; the lock carries the rest.
`.config/ci/verification.toml` holds the hosted GitHub job's Mise release, and ETHOS's common model
generates the pipelines from it; the GitLab jobs run the CI macOS guest's own Mise.

## Goals / Non-Goals

**Goals:**

- Every third-party pin at its latest stable release at least 24 hours old when the resolvers run,
  except the holds the proposal names.

**Non-Goals:**

- Moving the works, their pins, the checks, the `ethos` governing runtime or the Mise floor.
- Changing the Mise lock's format, which stays at version 3.

## Decisions

1. **Each resolver writes its own lock.** npm writes `package-lock.json` from the moved pin with
   `npm install --package-lock-only`; `mise upgrade --bump node` moves the configuration and the
   lock together. Compared: editing the versions by hand, which could not be trusted to satisfy the
   locks' integrity fields and checksums. A re-resolution with `npm update --package-lock-only` at
   the current pins, run on a copy of `dev` before the Change, moved nothing.
2. **The hosted Mise moves through the projection.** Only `[supply] mise_version` changes by hand;
   the generated workflow takes exactly the patch `ethos lane project` previews, and
   `.gitlab-ci.yml` is generated again with the same bytes.
3. **Mise 2026.12.4, not 2026.12.5.** 2026.12.5 was published on 7 December 2026 at 11:23 UTC and
   passes the release age three hours after the resolvers ran; the next move takes it.

## Risks / Trade-offs

- [Prettier 3.10.2 formats a tracked file differently] → `mise run check` runs the formatting check
  over every tracked input; a changed layout stops the Change.
- [Mise 2026.12.4 changes the hosted bootstrap] → the proposal's push runs the hosted jobs on both
  Forges, and the landing waits for them; restoring the earlier parameter rolls it back.
- [Mise reads the version-3 lock differently] → task 1.2 checks the lock with `mise lock --check`.

## Migration Plan

The Change lands on `dev` in its own lane. Rollback is the revert of its commits; no stored state
changes.

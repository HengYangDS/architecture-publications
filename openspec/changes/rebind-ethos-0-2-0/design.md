## Context

See [proposal.md](proposal.md). ETHOS 0.2.0 is the first stable release after 0.2.0-beta.18. The reference move in
`data-department-work-guidelines` (`rebind-ethos-0-2-0`, commits `40b29d9e` and `e7b2c34d`) changed only the pin,
`mise.lock` and `CHANGELOG.md` for that repository.

## Goals / Non-Goals

**Goals:**

- Pin ETHOS 0.2.0 with its lock and provenance.

**Non-Goals:**

- No change to the verification scripts, the works, the tests, `.ethos/profile.toml` or the specifications.

## Decisions

### D1. Raise the pin and regenerate the lock

- `.config/mise/config.toml` sets `"github:HengYangDS/ethos" = "0.2.0"`; `mise lock` writes the release's three
  platform entries into `.config/mise/mise.lock` with their checksums and `github-attestations` provenance.

### D2. Checks

- `mise run check` passes, `mise lock --dry-run` reports no change, and `ethos status` reports no screen gap.
- Applies to: `.config/mise/config.toml`, `.config/mise/mise.lock`, `CHANGELOG.md`.

## Risks / Trade-offs

- [0.2.0 was cut without a release candidate and without the observation stage] → DR-0053 in ETHOS waives that
  stage evidence for 0.2.0 alone; the owner approved the move for all managed repositories.

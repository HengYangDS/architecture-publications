# Design: Upgrade the mise lockfile format

## Context

`.config/mise/mise.lock` is at format version 3, with `node 26.15.1` and
`github:HengYangDS/ethos 0.3.0-beta.3` locked for linux-arm64, linux-x64 and macos-arm64.
`mise lock --dry-run` found 0 of 6 platform entries that would change.

## Goals / Non-Goals

**Goals:**

- The lockfile is rewritten in the newest format by native `mise lock --upgrade`.
- The locked versions, checksums and provenance stay the same.

**Non-Goals:**

- Changing any pinned version or adding a tool.

## Decisions

### 1. Native command only

`mise lock --upgrade` rewrites the lockfile; the diff is reviewed before the commit.

## Risks / Trade-offs

- The command downloads the archives again for lock-time provenance verification -> the lane runs
  it once; a slow download only delays the Change.
- Collaborators on an older mise can no longer read the lockfile -> the repository pins mise
  `min_version = "2026.10.14"` and the host runs 2026.12.20.

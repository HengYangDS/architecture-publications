# Tasks

## 1. The pin

- [x] 1.1 `.config/mise/config.toml` pins `"github:HengYangDS/ethos" = "0.2.0"` and `.config/mise/mise.lock`
      pins the release's three platforms with provenance. Done when `mise lock --dry-run` reports no change.
      (Met 2026-12-23: `mise lock github:HengYangDS/ethos` checked 3 targets, pruned the beta.18 entry;
      `mise lock --dry-run` reports 0 of 6 platform entries would change.)

## 2. The record of the change

- [x] 2.1 `CHANGELOG.md` `[Unreleased]` names the pin and the lock. Done when `mise run check` passes.
      (Met 2026-12-23: the bullet stands first under Unreleased `### Changed`.)

## 3. Checks

- [x] 3.1 `mise run check` passes, `mise lock --dry-run` reports no change, and `ethos status` reports no screen
      gap. Done when all three are read on the lane head.
      (Met 2026-12-23: 26 tests pass; 0 of 6 lock entries change; `ethos status` under 0.2.0 reports no screen gap.)

## Workflow follow-up

- The full proof runs on the archived head under one host ticket; the head lands, `dev` is published to GitHub,
  and the lane is retired.

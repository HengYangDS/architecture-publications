# Tasks

## 1. The pin

- [x] 1.1 `.config/mise/config.toml` pins `"github:HengYangDS/ethos" = "0.2.0-beta.18"` and
      `.config/mise/mise.lock` pins the release's three platforms with provenance. (Met: `mise lock`, 6 targets;
      `mise lock --dry-run` 0 of 6 change.)
- [x] 1.2 `.ethos/profile.toml` declares `[screen] modules = ["tools/verification/concepts-sources.mjs"]`.
      (Met: `ethos status` reports no screen gap.)

## 2. The record of the change

- [x] 2.1 `CHANGELOG.md` `[Unreleased]` names the pin, the lock provenance and the declared screen module.
      (Met: `CHANGELOG.md` bullet.)

## 3. Checks

- [x] 3.1 `mise run check` passes, `mise lock --dry-run` reports no change, and `ethos status` reports no
      `screen-output` or `structured-logging` gap. (Met: 26 tests pass; 0 of 6 lock entries change; status dirty
      pass with no screen gap.)

## Workflow follow-up

- The full proof runs on the archived head under one host ticket; the head lands, `dev` is published to GitHub,
  and the lane is retired.

# Tasks

## 1. The pin

- [ ] 1.1 `.config/mise/config.toml` pins `"github:HengYangDS/ethos" = "0.2.0-beta.18"` and
      `.config/mise/mise.lock` pins the release's three platforms with provenance.
- [ ] 1.2 `.ethos/profile.toml` declares `[screen] modules = ["tools/verification/concepts-sources.mjs"]`.

## 2. The record of the change

- [ ] 2.1 `CHANGELOG.md` `[Unreleased]` names the pin, the lock provenance and the declared screen module.

## 3. Checks

- [ ] 3.1 `mise run check` passes, `mise lock --dry-run` reports no change, and `ethos status` reports no
      `screen-output` or `structured-logging` gap.

## Workflow follow-up

- The full proof runs on the archived head under one host ticket; the head lands, `dev` is published to GitHub,
  and the lane is retired.

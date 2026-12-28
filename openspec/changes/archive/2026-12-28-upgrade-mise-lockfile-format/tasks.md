# Tasks

## 1. Upgrade

- [x] 1.1 Run `mise lock --upgrade` in the lane; done when `.config/mise/mise.lock` is rewritten in
      the newest format with the same versions and checksums and `mise lock --check --json` reports
      no problem. (2026-12-28: `mise lock --upgrade` rewrote `lockfile_version` from 3 to 5 with no
      other line changed; `mise lock --check --json` listed 6 entries with 0 problems.)

## 2. Verification

- [x] 2.1 Record the upgrade under `Unreleased` in `CHANGELOG.md`; done when `mise run check`
      passes on the lane head. (2026-12-28: `Unreleased` `Changed` names the upgrade; `mise run check`
      passed.)

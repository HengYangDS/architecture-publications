# Tasks

## 1. Re-pin

- [x] 1.1 Move the `ddwg` work's revision to `983a4a6950b6b5ef3f0464f1bf69e7e96e86d5ce` in both
      models and the short pin to `983a4a69` in README, concepts and both guides; done when no
      `938985fa` remains outside history and `mise run check` passes. (2026-12-28: only the
      historical `CHANGELOG.md` line keeps the old short hash; `mise run check` 26 pass and
      `concepts-sources.mjs publications/ddwg` read 198 sources existing at the pin.)
- [x] 1.2 Record the move under `Unreleased` in `CHANGELOG.md`; done when `mise run check` passes
      on the lane head. (2026-12-28: `Unreleased` `Changed` names the move; `mise run check` passed.)

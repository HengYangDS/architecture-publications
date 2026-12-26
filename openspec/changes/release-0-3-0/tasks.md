# Tasks

## 1. Name the release

- [x] 1.1 Set `VERSION` to 0.3.0 and move the changelog's Unreleased entries under `## [0.3.0] - 2026-12-26`, leaving an empty Unreleased heading above. Done: `cat VERSION` reads `0.3.0`, the changelog holds that dated section with the entries unchanged, and `mise run check` passes.
- [x] 1.2 Commit the change. Done: commit `d779c60` carries `VERSION` and the changelog.

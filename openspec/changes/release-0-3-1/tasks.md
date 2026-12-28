# Tasks

## 1. Name the release

- [x] 1.1 Set `VERSION` to 0.3.1 and move the changelog's Unreleased entries under
      `## [0.3.1] - 2026-12-28`, leaving an empty Unreleased heading above. Done: `cat VERSION` reads
      `0.3.1`, the changelog holds that dated section with the entries unchanged, and `mise run check`
      passes. (2026-12-28: `VERSION` reads `0.3.1`; the changelog diff adds only the dated heading;
      `mise run check` 26 pass.)
- [x] 1.2 Commit the change. Done: the commit carries `VERSION` and the changelog. (2026-12-28: commit
      `build: release 0.3.1`.)

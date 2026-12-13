## 1. The guides

- [x] 1.1 Add `feedback_links=false` to each guide's `@meta` line and say so in `CHANGELOG.md`. Done when `npm test` and `mise run check` pass.
      Met 2026-12-13: the twelve guides and the changelog carry it; `npm test` 18/18 and `mise run check` pass at the lane head.

## 2. The works

- [x] 2.1 Build the twelve works with Architecture Publisher 0.27.0 from the lane, and two from dev. Done when every build passes, no page from the lane shows the panel and both from dev do.
      Met 2026-12-13: archpub 0.27.0 built all twelve at exit 0 and no head page holds the panel; the two dev pages hold it
      (`build/runtime/work/pub-panel-off/run/verify-0-27-0/summary.txt`, one host ticket 06:13:37Z-06:27:22Z).

## 3. The release to build with

- [x] 3.1 Name Architecture Publisher 0.27.0 or later in `README.md`, correct the changelog's two entries that name 0.17.0 to 0.19.0, and record the move to model format version 4. Done when no tracked file outside the archive and the released sections names an earlier publisher as the one to build with, and `mise run check` passes.
      Met 2026-12-13: README and changelog name 0.27.0; the search below finds no other.

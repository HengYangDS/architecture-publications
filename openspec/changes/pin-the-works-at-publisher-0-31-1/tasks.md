# Tasks

## 1. The pin

- [x] 1.1 The README's "Building and publishing" paragraph names 0.31.1 in the three places it named
      0.30.0. Done when `grep -n "0\.30\.0" README.md` prints nothing and the paragraph still names
      0.27.0, the format version and Typst 0.15.1.
      Met 2026-12-27: `grep -n "0\.30\.0" README.md` prints nothing; the paragraph keeps 0.27.0, format version 5 and Typst 0.15.1.
- [x] 1.2 `CHANGELOG.md` `Unreleased` records the move. Done when a `Changed` bullet names 0.31.1 in
      place of 0.30.0.
      Met 2026-12-27: the `Changed` bullet names 0.31.1 in place of 0.30.0.

## 2. Checks

- [x] 2.1 `mise run check` passes in the lane. Done when it exits 0.
      Met 2026-12-27: `mise run check` exits 0, 26 passed, 0 failed.

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket; the accepted head lands and is
  published to GitHub. The works are rebuilt with Architecture Publisher 0.31.1 and the deliveries
  are shown for review.

# Tasks

## 1. The pin

- [x] 1.1 The README's "Building and publishing" paragraph names 0.32.0 in the three places it
      named 0.31.1. Done when `grep -n "0\.31\.1" README.md` prints nothing and the paragraph
      still names 0.27.0, the format version and Typst 0.15.1.
      Met 2026-12-31: `grep -n "0\.31\.1" README.md` prints nothing; 0.27.0, format version 5 and Typst 0.15.1 stay.
- [x] 1.2 `CHANGELOG.md` `Unreleased` records the move. Done when a `Changed` bullet names 0.32.0
      in place of 0.31.1.
      Met 2026-12-31: the `Changed` bullet names 0.32.0 in place of 0.31.1.

## 2. Checks

- [x] 2.1 `mise run check` passes in the lane. Done when it exits 0.
      Met 2026-12-31: `mise run check` exits 0, 26 passed, 0 failed.
- [x] 2.2 `archpub check --repo` under 0.32.0 passes for the six works. Done when all 12 models
      report ok. Evidence: `build/evidence/archpub-0-32-0/check-*.json`.
      Met 2026-12-31: 12 of 12 models ok, sources verified, strict writing.

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket; the accepted head lands and is
  published to GitHub. The works are rebuilt with Architecture Publisher 0.32.0 and the deliveries
  are shown for review.

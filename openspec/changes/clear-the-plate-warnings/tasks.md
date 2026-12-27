# Tasks

## 1. Clear the two warnings

- [x] 1.1 Shorten the English model's `edition` view summary so the notes column holds the summary and its
      parts' notes at the least size. Done when the composed `edition` plate records `notes.place` beside.
      Evidence: summary 322 chars; `check-en.json` records `notes: {place: beside, shown: lead, size: 10}`.
- [x] 1.2 Write the Chinese model's `reviewer-cli` and `cli-acceptance` relation labels with slashes so the
      `overview` view stands at 16 pt. Done when the composed `overview` plate records no `held` and the work
      stands at step 2.
      Evidence: `check-zh.json` records every plate `names: 16`, `overview` `step: 2`, no `held`.
- [x] 1.3 Run `archpub check --repo` for both languages. Done when both are `ok: true` with no
      `plate_notes_unset` and no `plate_type_reduced` warning.
      Evidence: `build/evidence/clear-plate-warnings/check-{en,zh}.json` (ticket 43060): both `ok: true`,
      166 of 166 owned, 0 uncovered; warnings only `line_row_untested` (two).

## 2. Record

- [x] 2.1 Record the two cleared warnings under `Unreleased` in `CHANGELOG.md`. Done when `mise run check`
      passes.
      Evidence: `mise run check` 26 pass, 0 fail.

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket; the accepted head lands and is
  published to GitHub; the deliveries are rebuilt with Architecture Publisher 0.31.1.

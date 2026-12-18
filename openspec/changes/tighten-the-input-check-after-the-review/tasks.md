# Tasks

## 1. The input check

- [x] 1.1 In `tools/verification/publication-inputs.mjs`, refuse an overview element whose `view` names no
      declared view, naming the id. Done when the new test in `tests/publication-overview.test.mjs` failed
      before the check and passes after.
      — Done: `the overview names only views the model declares` failed with `names no element for view stock`
      before, passes after.
- [x] 1.2 In `opensWithName`, count Chinese or Korean text directly after the title's first word as a boundary.
      Done when the new cases in `tests/publication-inputs.test.mjs` failed before the change and pass after.
      — Done: `Shop是一个商店。` and `Shop은 주문을 받는다.` failed before, pass after.
- [x] 1.3 In `verifyNaming`, strip a leading byte-order mark and split on CRLF as well as LF. Done when the new
      test failed before the change and passes after.
      — Done: both naming tests failed on the BOM/CRLF body before, pass after.
- [x] 1.4 In `verifyCustody`, accept 40- or 64-hex ids through `REVISION` for `sourceCommit`, `sourceTree`
      and `preservationCommit`, and name the member when a `.json` member does not parse. Done when the new
      tests failed before the change and pass after.
      — Done: the 64-hex record failed `sourceCommit is not a full commit` before, passes after; the broken
      JSON member is refused by name.
- [x] 1.5 In `verifyModel`, refuse a component id declared twice, and rename the comparison's map to
      `referenceComponents`. Done when the new case in `tests/publication-inputs.test.mjs` failed before the
      check and passes after.
      — Done: the duplicate case failed before, passes after.

## 2. The tests

- [x] 2.1 Pin the loose expectations: the overview test names `stock`; the question-table test matches
      `has no question`, `names no known lens` and `names the unknown role reviewer`; the language tests match
      the full details message and the anchored `/overview/blocks/0/items$` path. Done when `npm test` passes.
      — Done: `npm test` passes (24 tests).
- [x] 2.2 Give the "lacks" case a fixture that breaks only that rule, and move the `guided` helper and the
      guide scaffolding shared by two tests into `tests/fixtures/works.mjs`. Done when `npm test` passes.
      — Done: `guided`, `guideDraft`, `writeGuide` and `viewed` live in the fixtures; `npm test` passes.

## 3. Record

- [x] 3.1 Add the `[Unreleased]` bullet in `CHANGELOG.md`. Done when `npm run check` passes.
      — Done: `npm run check` passes (format check and 24 tests).

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket.

# Tasks

## 1. The check

- [x] 1.1 In `tools/verification/concepts-sources.mjs`, accept a 40- or 64-hex commit as the pin through
      `REVISION`. Done when the new case in `tests/concepts-sources.test.mjs` failed before the change and passes
      after.
      — Done: the new case failed with `en/model.json pins no full revision` before, passes after.
- [x] 1.2 Add the test: a work pinned to a 64-hex commit is held against the checkout, which names the missing
      commit, not "pins no full revision". Done when `npm test` passes.
      — Done: `npm test` passes (26 tests).

## 2. Record

- [x] 2.1 Add the `Unreleased` bullet in `CHANGELOG.md`. Done when `mise run check` passes.
      — Done: `mise run check` passes (format check and 26 tests).

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket.

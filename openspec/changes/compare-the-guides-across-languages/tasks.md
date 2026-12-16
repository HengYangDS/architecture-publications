# Tasks

## 1. Check

- [x] 1.1 The input check holds each guide figure against the first language's figure of the same name, apart from
      the readers' texts and the locale. Done when a figure with another `line`, `from`, lane or extra key is
      refused in `tests/publication-languages.test.mjs` and the same figure in other words passes.
      Met 2026-12-16: the new test passes; without the change it fails and the overview test still passes. After the
      review it also refuses another `lane`, an attribute's other `name` and a figure in another locale than its
      model's, and passes a span's translated `name`; against the reviewed commit's check that test fails.
- [x] 1.2 `publications/ddwg/en/guide/history.timeline.json` drops its empty `layout`. Done when `npm test` passes on
      all six works.
      Met 2026-12-16: 20 of 20 pass; before the drop the check refused that figure at `/layout`.
- [x] 1.3 The unread `names` lists leave `tools/verification/publication-inputs.mjs`. Done when `npm run check`
      passes.
      Met 2026-12-16: it passes.

## 2. Record

- [x] 2.1 `README.md` and `CHANGELOG.md` say what the check compares. Done when `npm run format:check` passes.
      Met 2026-12-16: it passes.

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket.

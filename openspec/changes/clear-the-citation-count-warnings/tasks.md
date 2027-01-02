# Tasks

## 1. Clear the two warnings

- [x] 1.1 Change the English ETHOS model's `native-evidence-evidence-store` relation label to `keeps a receipt`
      and `work-lane-hooks` to `enables hooks`. Done when `archpub check --repo` on the English model reports
      no `citation_count_touches` warning.
      Evidence: `publications/ethos/en/model.json` lines for the two relations; `check-en.json` warnings.
- [x] 1.2 Run `archpub check --repo` on the English model at Architecture Publisher 0.32.0. Done when it is
      `ok: true` with warnings only `line_row_untested`.
      Evidence: `build/evidence/clear-citation-count-warnings/check-en.json` (ticket 13:48–14:04): `ok: true`,
      warnings two `line_row_untested`, no `citation_count_touches`.
- [x] 1.3 Run `archpub check --repo` on the Chinese model. Done when it is unchanged, `ok: true`.
      Evidence: `check-zh.json`: `ok: true`, warnings two `line_row_untested`.

## 2. Record

- [x] 2.1 Record the two cleared warnings under `Unreleased` in `CHANGELOG.md`. Done when `mise run check`
      passes.
      Evidence: `mise run check` 26 pass, 0 fail.

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket; the accepted head lands and is
  published to GitHub; the deliveries are rebuilt with Architecture Publisher 0.32.0.

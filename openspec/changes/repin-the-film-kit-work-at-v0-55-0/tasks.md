# Tasks

## 1. Measure the drift

- [x] 1.1 Run `archpub check --repo --against d0de51dc` for both languages and record the counts.
      Done when both reports are read. Evidence: `build/evidence/repin-filmkit-0-55-0/drift-055-{en,zh}.json`
      (ticket 17893): 51 commits, 20 of 247 owned files modified, 117 citations shifted, 9 touched,
      151 same, 0 refused, 2 uncovered (`src/filmkit/picture/native-plan.mjs`, `src/filmkit/picture/values.py`).

## 2. Re-pin Film Kit at v0.55.0

- [x] 2.1 Move `repository.revision` to `d0de51dcd9108d20b4e9c8b45758b888b6f059eb` in both models,
      move the shifted citations, reread the touched ones, own the uncovered files. Done when
      `archpub check --repo` at the new pin reports nothing refused for both models. Evidence:
      `build/evidence/repin-filmkit-0-55-0/check-055-{en,zh}.json` (ticket 49991): both ok, 249 of
      249 files owned, 249 sources verified.
- [x] 2.2 Correct the claims the release made false in the models, the guides, the README and the
      term table. Done when every stated behaviour matches v0.55.0. Evidence: the same check
      reports both pages delivered and no refused citation.
- [x] 2.3 Count 0.54.0 and 0.55.0 in the history and give them timeline events; name the pin in the
      README, the term table, the guide answer line and the scope. Done when `archpub check --repo`
      passes. Evidence: `check-055-{en,zh}.json` ok; timeline events `v540` and `v550` in both
      languages.

## 3. Record

- [x] 3.1 Record the re-pin under `Unreleased` in `CHANGELOG.md`. Done when `mise run check` passes.
      Evidence: `mise run check` in the lane passed (26 tests, format check clean).

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket; the accepted head lands and is
  published to GitHub.

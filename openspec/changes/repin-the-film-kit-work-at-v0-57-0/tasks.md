# Tasks

## 1. Measure the drift

- [x] 1.1 Run `archpub check --repo --against 503cfe84` for both languages and record the counts.
      Done when both reports are read. Evidence: `build/evidence/repin-filmkit-0-57-0/drift-{en,zh}.json`
      (ticket 49136): 35 commits, 28 of 249 owned files modified, 123 citations shifted, 7 touched,
      151 same, 0 refused, 0 uncovered.

## 2. Re-pin Film Kit at v0.57.0

- [x] 2.1 Move `repository.revision` to `503cfe84c81d08098505942fbfd9eeb615c458f7` in both models,
      move the shifted citations and reread the touched ones. Done when `archpub check --repo` at
      the new pin reports nothing refused for both models. Evidence:
      `build/evidence/repin-filmkit-0-57-0/check-057-{en,zh}.json` (ticket 84662): both ok, 249 of
      249 files owned, 249 sources verified, 0 refused.
- [x] 2.2 Correct the claims the releases made false and state the new behaviours in the models,
      the guides, the README and the term table. Done when every stated behaviour matches v0.57.0
      and the same check reports both pages delivered and no refused citation. Evidence:
      `check-057-{en,zh}.json` ok, guide delivered with strict writing, sources verified.
- [x] 2.3 Count 0.55.1, 0.56.0 and 0.57.0 in the history and give them timeline events; name the
      pin in the README, the term table, the guide answer line and the scope. Done when
      `archpub check --repo` passes. Evidence: `check-057-{en,zh}.json` ok; timeline events `v551`,
      `v560` and `v570` in both languages.

## 3. Record

- [x] 3.1 Record the re-pin under `Unreleased` in `CHANGELOG.md`. Done when `mise run check` passes.
      Evidence: `mise run check` in the lane passed (26 tests, format check clean).

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket; the accepted head lands and is
  published to GitHub.

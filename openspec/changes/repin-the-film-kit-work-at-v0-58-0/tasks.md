# Tasks

## 1. Measure the drift

- [x] 1.1 Run `archpub check --repo --against c2c28d18` for both languages and record the counts.
      Done when both reports are read. Evidence: `build/evidence/repin-filmkit-0-58-0/drift-{en,zh}.json`
      (ticket 22819): 10 commits, 5 of 249 owned files modified, 124 citations shifted, 4 touched,
      161 same, 0 refused, 0 uncovered.

## 2. Re-pin Film Kit at v0.58.0

- [x] 2.1 Move `repository.revision` to `c2c28d18e3220421fc743faea6c14395ac43f925` in both models,
      move the shifted citations and reread the touched ones. Done when `archpub check --repo` at
      the new pin reports nothing refused for both models. Evidence:
      `build/evidence/repin-filmkit-0-58-0/check-058-{en,zh}.json` (ticket 38222): both ok, 250 of
      250 files owned, 250 sources verified, 0 refused.
- [x] 2.2 Correct the claims the release changed and state the text review gate in the models, the
      guides, the README and the term table. Done when every stated behaviour matches v0.58.0 and
      the same check reports both pages delivered and no refused citation. Evidence:
      `check-058-{en,zh}.json` ok, guide delivered with strict writing, sources verified.
- [x] 2.3 Count 0.58.0 in the history and give it a timeline event; name the pin in the README, the
      term table, the guide answer line and the scope. Done when `archpub check --repo` passes.
      Evidence: `check-058-{en,zh}.json` ok; timeline event `v580` in both languages.

## 3. Record

- [x] 3.1 Record the re-pin under `Unreleased` in `CHANGELOG.md`. Done when `mise run check` passes.
      Evidence: `mise run check` in the lane passed (26 tests, format check clean).

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket; the accepted head lands and is
  published to GitHub.

# Tasks

## 1. Measure the drift

- [x] 1.1 Run `archpub check --repo --against 0c8543b5` for both languages and record the counts.
      Done when both reports are read. Evidence: `build/evidence/repin-ethos-0-3-0-beta-3/drift-{en,zh}.json`
      (ticket 5068): 8,896 commits, 90 of 574 owned files modified, 53 citations shifted, 7
      touched, 121 same, 0 refused, 1 uncovered (`src/ethos/application/forge.py`).

## 2. Re-pin ETHOS at v0.3.0-beta.3

- [x] 2.1 Move `repository.revision` to `0c8543b50693e5e988f743cf3d3253cd78ad42cd` in both models,
      move the shifted citations, reread the touched ones, own the uncovered file. Done when
      `archpub check --repo` at the new pin reports nothing refused for both models. Evidence:
      `build/evidence/repin-ethos-0-3-0-beta-3/check-{en,zh}.json` (ticket 14420): both ok, 591 of
      591 files owned, 591 sources verified.
- [x] 2.2 Correct the claims the releases made false in the models, the guides, the README and the
      term table. Done when every stated behaviour matches v0.3.0-beta.3. Evidence: the same
      check reports both pages delivered and no refused citation.
- [x] 2.3 Count 0.3.0-beta.1, 0.3.0-beta.2 and 0.3.0-beta.3 in the history and give them timeline
      events; name the pin in the README, the term table, the guide answer line and the scope.
      Done when `archpub check --repo` passes. Evidence: `check-{en,zh}.json` ok; timeline events
      `v030-beta-1`, `v030-beta-2`, `v030-beta-3` in both languages.

## 3. Record

- [x] 3.1 Record the re-pin under `Unreleased` in `CHANGELOG.md`. Done when `mise run check` passes.
      Evidence: `mise run check` in the lane passed (26 tests, format check clean).

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket; the accepted head lands and is
  published to GitHub.

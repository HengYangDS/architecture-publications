# Tasks

## 1. Measure the drift

- [x] 1.1 Run `archpub check --repo --against 83dfcf85` for both languages and record the counts.
      Done when both reports are read. Evidence: `build/evidence/repin-ddwg-v11-4-0/drift-{en,zh}.json`
      (ticket 74966): 25 commits, 22 modified, 8 moved, 35 unchanged, 22 shifted, 18 moved, 52
      touched, 38 same, 9 uncovered (`docs/governance/*`), 3 taken.

## 2. Re-pin DDWG at v11.4.0

- [x] 2.1 Move `repository.revision` to `83dfcf850fe12c2837865de20e1853eaedfe552d` in both models,
      move the shifted and moved citations, reread the touched ones and own the nine files under
      `docs/governance/`. Done when `archpub check --repo` at the new pin reports nothing refused
      for both models. Evidence: `build/evidence/repin-ddwg-v11-4-0/check-114-{en,zh}.json` (ticket 95852): both ok, 69 of 69 files owned, 69 sources verified, 0 refused.
- [x] 2.2 Correct the claims the release changed and state the new rules and files in the models,
      the guides, the README and the term table. Done when every stated claim matches v11.4.0 and
      the same check reports both pages delivered and no refused citation. Evidence:
      `check-114-{en,zh}.json` ok, guide delivered with strict writing, sources verified.
- [x] 2.3 Count 11.4.0 in the history and give it a timeline event; name the pin in the README, the
      term table, the guide answer line and the scope. Done when `archpub check --repo` passes.
      Evidence: `check-114-{en,zh}.json` ok; timeline event `v1140` in both languages.

## 3. Record

- [x] 3.1 Record the re-pin under `Unreleased` in `CHANGELOG.md`. Done when `mise run check` passes.
      Evidence: `mise run check` in the lane passed (26 tests, format check clean).

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket; the accepted head lands and is
  published to GitHub.

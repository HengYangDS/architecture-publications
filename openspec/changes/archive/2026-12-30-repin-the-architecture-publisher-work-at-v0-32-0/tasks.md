# Tasks

## 1. Measure the drift

- [x] 1.1 Run `archpub check --repo --against da6c5cef` for both languages and record the counts.
      Done when both reports are read. Evidence: `build/evidence/repin-archpub-0-32-0/drift-{en,zh}.json`:
      69 commits, 19 of 166 owned files modified, 1 deleted, 2 added, 62 citations shifted,
      9 moved, 3 touched, 176 same, 0 refused, 0 uncovered.

## 2. Re-pin Architecture Publisher at v0.32.0

- [x] 2.1 Move `repository.revision` to `da6c5cef6cccdde8d71a83100d0d3dbd40a7af6f` in both models,
      move the shifted and moved citations and reread the touched ones. Done when `archpub check --repo` at the new pin reports nothing refused for both models. Evidence:
      `build/evidence/check4-{en,zh}.json`: both ok, 167 of 167 files owned, sources and guide
      verified.
- [x] 2.2 Correct the claims the release changed and state the redrawn repository section in the
      guides, the README and the term table. Done when every stated behaviour matches v0.32.0 and
      the same check reports both pages delivered and no refused citation. Evidence:
      `check4-{en,zh}.json` ok, guide delivered.
- [x] 2.3 Count 0.32.0 in the history and give it a timeline event; name the pin in the README, the
      term table, the guide answer line and the scope. Done when `archpub check --repo` passes.
      Evidence: `check4-{en,zh}.json` ok; timeline event `v0320` in both languages.

## 3. Record

- [x] 3.1 Record the re-pin under `Unreleased` in `CHANGELOG.md`. Done when `npm run check` passes.
      Evidence: `npm run check` in the lane passed (26 tests, format check clean).

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket; the accepted head lands and is
  published to GitHub.

# Tasks

## 1. Measure the drift

- [x] 1.1 Run `archpub check --repo --against fb6e07b7` for both languages and record the counts.
      Done when both reports are read. Evidence: `build/evidence/repin-ddwg-v11-3-0/drift-{en,zh}.json`
      (ticket 76074): 103 commits, 32 of 51 in-scope files modified, 72 citations shifted, 20
      touched, 36 same, 0 refused, 4 uncovered (`docs/reference/*`), 7 decision records and 3
      guides taken.

## 2. Re-pin DDWG at v11.3.0

- [x] 2.1 Move `repository.revision` to `fb6e07b77f747913f0c09b51bfafa8a8e80decb1` in both models,
      move the shifted citations, reread the touched ones and own the four reference files. Done
      when `archpub check --repo` at the new pin reports nothing refused for both models.
      Evidence: `build/evidence/repin-ddwg-v11-3-0/check-113-{en,zh}.json` (ticket 65066): both ok, 65 of 65 files owned, 65 sources verified, 0 refused.
- [x] 2.2 Correct the claims the release changed and state the new rules and files in the models,
      the guides, the README and the term table. Done when every stated claim matches v11.3.0 and
      the same check reports both pages delivered and no refused citation. Evidence:
      `check-113-{en,zh}.json` ok, guide delivered with strict writing, sources verified.
- [x] 2.3 Count 11.3.0 in the history and give it a timeline event; name the pin in the README, the
      term table, the guide answer line and the scope. Done when `archpub check --repo` passes.
      Evidence: `check-113-{en,zh}.json` ok; timeline event `v1130` in both languages.

## 3. Record

- [x] 3.1 Record the re-pin under `Unreleased` in `CHANGELOG.md`. Done when `mise run check` passes.
      Evidence: `mise run check` in the lane passed (26 tests, format check clean).

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket; the accepted head lands and is
  published to GitHub.

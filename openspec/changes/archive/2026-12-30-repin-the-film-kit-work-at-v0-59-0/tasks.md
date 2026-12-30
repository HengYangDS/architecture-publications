# Tasks

## 1. Measure the drift

- [x] 1.1 Run `archpub check --repo --against 80e760eb` for both languages and record the counts.
      Done when both reports are read. Evidence: `build/evidence/repin-filmkit-0-59-0/drift-{en,zh}.json`
      (ticket 7656): 22 commits, 8 of 250 owned files modified, 123 citations shifted, 1 touched,
      168 same, 0 refused, 1 uncovered (`src/filmkit/narration/picture_words.py`).

## 2. Re-pin Film Kit at v0.59.0

- [x] 2.1 Move `repository.revision` to `80e760eb82d78ad647191f6e3ed0ed1701343252` in both models,
      move the shifted citations, reread the touched one and own the uncovered file. Done when
      `archpub check --repo` at the new pin reports nothing refused for both models. Evidence:
      `build/evidence/repin-filmkit-0-59-0/check-059-{en,zh}.json` (ticket 34280): both ok, 251 of
      251 files owned, 251 sources verified, 0 refused.
- [x] 2.2 Correct the claims the release changed and state the new behaviours in the models, the
      guides, the README and the term table. Done when every stated behaviour matches v0.59.0 and
      the same check reports both pages delivered and no refused citation. Evidence:
      `check-059-{en,zh}.json` ok, guide delivered with strict writing, sources verified.
- [x] 2.3 Count 0.59.0 in the history and give it a timeline event; name the pin in the README, the
      term table, the guide answer line and the scope. Done when `archpub check --repo` passes.
      Evidence: `check-059-{en,zh}.json` ok; timeline event `v590` in both languages.

## 3. Record

- [x] 3.1 Record the re-pin under `Unreleased` in `CHANGELOG.md`. Done when `mise run check` passes.
      Evidence: `mise run check` in the lane passed (26 tests, format check clean).

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket; the accepted head lands and is
  published to GitHub.

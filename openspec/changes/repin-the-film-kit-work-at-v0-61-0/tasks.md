# Tasks

## 1. Measure the drift

- [x] 1.1 Run `archpub check --repo --against 8fc274a8` for both languages and record the counts.
      Done when both reports are read. Evidence: `build/evidence/repin-filmkit-0-61-0/drift-{en,zh}.json`
      (ticket 31785): 26 commits, 127 shifted, 3 touched (`readme-install`, `records-doc`,
      `runs-doc`), 165 same, 0 refused, 0 uncovered; two new files taken by existing components.

## 2. Re-pin Film Kit at v0.61.0

- [x] 2.1 Move `repository.revision` to `8fc274a8aed45dded7d39bc2f4cf5bc16c320532` in both models,
      move the shifted citations and reread the three touched ones. Done when `archpub check --repo`
      at the new pin reports nothing refused for both models. Evidence:
      `build/evidence/repin-filmkit-0-61-0/check-061-{en,zh}.json` (tickets 62157, 39052): both ok,
      253 of 253 files owned, 253 sources verified, 0 refused; `records-doc` moves to 1:22 and
      `runs-doc` to 1:39.
- [x] 2.2 Correct the claims the release changed and state the new rules in the models, the
      guides, the README and the term table. Done when every stated claim matches v0.61.0 and
      the same check reports both pages delivered and no refused citation. Evidence:
      `check-061-{en,zh}.json` ok, guide delivered with strict writing, sources verified; the
      guide adds the memory reading in the run record, the flow primitive and the flow sweep.
- [x] 2.3 Count 0.60.0 and 0.61.0 in the history and give them timeline events; name the pin in
      the README, the term table, the guide answer line and the scope. Done when
      `archpub check --repo` passes. Evidence: `check-061-{en,zh}.json` ok; timeline events
      `v0600` and `v0610` in both languages.

## 3. Record

- [x] 3.1 Record the re-pin under `Unreleased` in `CHANGELOG.md`. Done when `mise run check` passes.
      Evidence: `mise run check` in the lane passed (26 tests, format check clean).

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket; the accepted head lands and is
  published to GitHub.

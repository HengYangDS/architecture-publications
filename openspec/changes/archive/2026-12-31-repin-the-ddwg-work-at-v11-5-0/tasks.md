# Tasks

## 1. Measure the drift

- [x] 1.1 Run `archpub check --repo --against bd2b9588` for both languages and record the counts.
      Done when both reports are read. Evidence: `build/evidence/repin-ddwg-v11-5-0/drift-{en,zh}.json`
      (ticket 93325): 14 commits, 7 modified (`CHANGELOG.md`, `VERSION`,
      `docs/guides/land-and-publish.md`, `docs/guides/publish-a-release.md`,
      `docs/reference/consumers.md`, `docs/reference/ethos-requests.md`, `openspec/config.yaml`),
      34 shifted, 2 touched (`contrib-cut`, `version-file`), 96 same, 0 refused, 0 uncovered.

## 2. Re-pin DDWG at v11.5.0

- [x] 2.1 Move `repository.revision` to `bd2b9588c3667c83b0e38975032c26a3bbe1730d` in both models,
      move the shifted citations and reread the two touched ones. Done when `archpub check --repo`
      at the new pin reports nothing refused for both models. Evidence:
      `build/evidence/repin-ddwg-v11-5-0/check-115-{en,zh}.json` (ticket 26374): both ok, 69 of 69
      files owned, 69 sources verified, 0 refused; `contrib-cut` moves to 27:45.
- [x] 2.2 Correct the claims the release changed and state the new rules in the models, the
      guides, the README and the term table. Done when every stated claim matches v11.5.0 and
      the same check reports both pages delivered and no refused citation. Evidence:
      `check-115-{en,zh}.json` ok, guide delivered with strict writing, sources verified; the
      guide adds the edition cadence, the GitHub protected-branch push and the Change relative-link
      rules.
- [x] 2.3 Count 11.5.0 in the history and give it a timeline event; name the pin in the README, the
      term table, the guide answer line and the scope. Done when `archpub check --repo` passes.
      Evidence: `check-115-{en,zh}.json` ok; timeline event `v1150` in both languages.

## 3. Record

- [x] 3.1 Record the re-pin under `Unreleased` in `CHANGELOG.md`. Done when `mise run check` passes.
      Evidence: `mise run check` in the lane passed (26 tests, format check clean).

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket; the accepted head lands and is
  published to GitHub.

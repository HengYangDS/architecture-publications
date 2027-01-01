# Tasks

## 1. Measure the drift

- [x] 1.1 Run `archpub check --repo --against 4fadfb5d` for both languages and record the counts.
      Done when both reports are read. Evidence: `build/evidence/repin-ddwg-v11-6-0/drift-{en,zh}.json`
      (ticket 82479): 28 commits, 35 shifted, 9 touched (`gov-archive`, `gov-checks`,
      `contrib-check`, `contrib-spelling`, `contrib-prove`, `contrib-cut`, `contrib-verify`,
      `gates-registry`, `version-file`), 92 same, 0 refused, 0 uncovered.

## 2. Re-pin DDWG at v11.6.0

- [x] 2.1 Move `repository.revision` to `4fadfb5d29f52c24dcce1b722654053936c395f3` in both models,
      move the shifted citations and reread the nine touched ones. Done when `archpub check --repo`
      at the new pin reports nothing refused for both models. Evidence:
      `build/evidence/repin-ddwg-v11-6-0/check-116-{en,zh}.json` (tickets 63104, 2481): both ok,
      69 of 69 files owned, 69 sources verified, 0 refused.
- [x] 2.2 Correct the claims the release changed and state the new rules in the models, the
      guides, the README and the term table. Done when every stated claim matches v11.6.0 and
      the same check reports both pages delivered and no refused citation. Evidence:
      `check-116-{en,zh}.json` ok, guide delivered with strict writing, sources verified; the
      guide adds the per-peer proposal-ref retirement, the unacquired run, the evidence
      retention, the ETHOS release steps and the interim holds.
- [x] 2.3 Count 11.6.0 in the history and give it a timeline event; name the pin in the README, the
      term table, the guide answer line and the scope. Done when `archpub check --repo` passes.
      Evidence: `check-116-{en,zh}.json` ok; timeline event `v1160` in both languages.

## 3. Record

- [x] 3.1 Record the re-pin under `Unreleased` in `CHANGELOG.md`. Done when `mise run check` passes.
      Evidence: `mise run check` in the lane passed (26 tests, format check clean).

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket; the accepted head lands and is
  published to GitHub.

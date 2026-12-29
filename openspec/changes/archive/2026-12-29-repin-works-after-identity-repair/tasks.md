# Tasks

## 1. Move the pins

- [x] 1.1 Move the `ethos` and `openai-responses-proxy` work revisions, the two `source.json`
      custody fields and the short pins in README, concepts and guides to the rewritten commits.
      Done when no old oid remains outside history and `mise run check` passes. Evidence:
      `mise run check` in the lane passed (26 tests, format check clean); the old oids remain only
      in the historical `[0.3.0]` lines of `CHANGELOG.md`.
- [x] 1.2 Record the move under `Unreleased` in `CHANGELOG.md`. Done when `mise run check` passes
      on the lane head. Evidence: the same `mise run check` passed.
- [x] 1.3 Check both works at their new pins. Done when `archpub check --repo` reports both ok
      with every source verified. Evidence: `build/evidence/repin-after-identity-repair/check-{ethos,openai-responses-proxy}-{en,zh}.json`
      (ticket 72213): 4/4 ok, ETHOS 574 of 574 files owned at `74caf681`, OpenAI Responses Proxy
      79 of 79 at `58930cef`, sources verified.

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket; the accepted head lands and is
  published to GitHub.

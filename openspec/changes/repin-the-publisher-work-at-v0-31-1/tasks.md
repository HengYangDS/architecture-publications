# Tasks

## 1. Measure the drift

- [x] 1.1 Run `archpub check --repo --against b93a53e7` for both languages and record the counts. Done when
      both reports are read. Evidence: `build/evidence/repin-0-31-1/drift-0311-{en,zh}.json` (ticket 31799):
      195 commits, 73 of 134 files modified, 6 deleted, 38 added, 24 components modified, 41 relations changed,
      0 refused, 1 uncovered (`src/typeface.mjs`), 251 citations (120 shifted, 67 touched, 63 same, 1 gone).

## 2. Re-pin Architecture Publisher at v0.31.1

- [ ] 2.1 Move `repository.revision` to `b93a53e7` in both models, move the shifted citations, reread the
      touched ones, own the added files and settle the deleted ones. Done when `archpub check --repo` at the
      new pin reports nothing refused for both models.
      State: revision moved, 120 shifted citations moved, `src/typeface.mjs` added to the `typefaces` claim;
      touched citations still to reread (guide and 11 figure JSON citations).
- [ ] 2.2 Correct the claims the release made false in the models, the guides, the README and the term table.
      Done when every stated behaviour matches v0.31.1.
      State: `model.json` en/zh rewritten; guides, README, `concepts.md` and `CHANGELOG.md` still at v0.30.0.
- [ ] 2.3 Count 0.31.0 and 0.31.1 in the history and give them timeline events; name the pin in the README,
      the term table, the guide answer line and the scope. Done when `archpub check --repo` passes.
      State: the scope names v0.31.1; the guide answer line, history count, timeline events, README and term
      table remain.

## 3. Record

- [ ] 3.1 Record the re-pin under `Unreleased` in `CHANGELOG.md`. Done when `mise run check` passes.

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket; the accepted head lands and is
  published to GitHub; the deliveries are rebuilt with Architecture Publisher 0.31.1.
- Handoff notes: `build/evidence/repin-0-31-1/HANDOFF.md` (ignored by Git, local only).

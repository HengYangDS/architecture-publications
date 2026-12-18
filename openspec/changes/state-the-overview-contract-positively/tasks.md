# Tasks

## 1. Positive contract

- [x] 1.1 Delete the retired-composition string branch in `tools/verification/publication-inputs.mjs` so the
      shape assertion is the only overview check. Done when `npm test` passes.
- [x] 1.2 Update `tests/publication-inputs.test.mjs`: rename the overview test to state the contract positively
      and assert the one message for every refused shape, a string included. Done when `npm test` passes.
- [x] 1.3 State the changed requirement in the change's delta spec and add the `Unreleased` bullet in
      `CHANGELOG.md`. Done when `openspec validate state-the-overview-contract-positively --strict` and
      `mise run check` pass.

## 2. Proof

- [ ] 2.1 Commit the change, archive it, and run the full ETHOS proof on the archived head under one host
      ticket. Done when the proof verdict is pass.

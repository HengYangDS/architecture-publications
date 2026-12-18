# Tasks

## 1. Positive contract

- [ ] 1.1 Delete the retired-composition string branch in `tools/verification/publication-inputs.mjs` so the
      shape assertion is the only overview check. Done when the file has no reference to the retired name and
      `npm test` passes after 1.2.
- [ ] 1.2 Update `tests/publication-inputs.test.mjs`: rename the overview test to state the contract positively
      and assert the one message for every refused shape, a string included. Done when `npm test` passes.
- [ ] 1.3 Update `openspec/specs/publication-inputs/spec.md` and `CHANGELOG.md`. Done when `openspec validate
      state-the-overview-contract-positively --strict` and `mise run check` pass.

## 2. Proof

- [ ] 2.1 Commit the change, archive it, and run the full ETHOS proof on the archived head under one host
      ticket. Done when the proof verdict is pass.

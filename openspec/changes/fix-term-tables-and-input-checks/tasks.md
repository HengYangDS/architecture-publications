# Tasks

## 1. Term tables

- [x] 1.1 In `publications/aigw-client/concepts.md` name the three files moved before v0.18.3
      (`docs/reference/product-concepts.md`, `docs/architecture/terminal-experience.md`,
      `docs/guides/real-client-acceptance.md`), and in `publications/ddwg/concepts.md` name, for the 26
      rows whose source v11.1.0 deleted, the file at the pin that defines or uses the term (in the pin's
      own wording where it differs), and drop the
      `outage` row. Done when every path in both tables exists at its pin.
      — Done: `check:concepts` passes for aigw-client (168) and ddwg (198).
- [x] 1.2 Write the Source column's code spans as paths at the pin alone: remove code spans around the
      work's own `model.json` and guide, the symbols, the film contract `concepts.toml` and the film
      files cited after `ethos-film` or `ddwg-film`. Done when `npm run check:concepts` passes for all
      six works at their pins.
      — Done: `check:concepts` passes for all six works (168, 272, 198, 169, 296, 154).

## 2. The check

- [x] 2.1 Add `tools/verification/concepts-sources.mjs` and `npm run check:concepts`, holding each code
      span of a Source cell to a path at the work's pinned revision in a checkout. Done when its tests
      pass with a temporary Git repository and the command passes for all six works.
      — Done: `tests/concepts-sources.test.mjs` passes; `npm run check` passes (23 tests).
- [x] 2.2 Close the input-check gaps in `tools/verification/publication-inputs.mjs`: a model's title,
      unique view ids, an object guide figure and question-table entry with a string id, a figure's
      locale in a work of one language, resolved local paths, and assertion messages; add a
      counter-example test for each. Done when each new test is seen failing before its check and
      `npm test` passes after.
      — Done: each new test failed before its check; `npm test` passes.

## 3. Record

- [x] 3.1 State in `CONTRIBUTING.md` and `README.md` that a re-pin is complete once its rebuilt
      deliveries are accepted and published; drop the two superseded `[Unreleased]` bullets in
      `CHANGELOG.md` and record this change. Done when `npm run check` passes.
      — Done: `npm run check` passes.

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket.

# Tasks

## 1. Read the released model format

- [x] 1.1 Convert the twelve models to version 5 with `archpub migrate`, keeping a conversion only when its report has no `moved` entry and recording each `stated` entry. Done: every `model.json` declares `"version": 5` and names the `style.json` beside it; all twelve reports carry the same claim and cited counts as their originals, `moved: []` and `stated: []`, and each converted model equals its original with only `palette` and the kinds' `icon` entries moved out and `style` and `version: 5` added.

## 2. Hold the input check to the format

- [x] 2.1 State format version 5 in `README.md`, and that each model's style is a file beside it. Done: the format sentence names version 5, the style file, and 0.29.0 as the release the works are built with.
- [x] 2.2 Require version 5 and a resolved style pointer in `verifyModel`, admit that file in the language directory's allowed names, add version 4 to the refused cases, and give the fixture model its style. Done: `npm test` passes 18/18, and a model at version 4, one naming no style, and one naming a style it does not hold each fail for that reason.

## 3. Prove the works on the released publisher

- [x] 3.1 Check all twelve models against their pinned checkouts with 0.29.0's `archpub check`. Done: all twelve exit 0 with no problem; the run's readings are below.
- [x] 3.2 Run `mise run check` in the repository. Done: the formatters' checks pass after `mise run fix`, and the eighteen input tests pass.
- [x] 3.3 Commit the change. Done: commit `a1e134d` carries the twelve models, the twelve style files, the README sentence and the input check's rule.

## What the twelve-model run reported

Each run admitted every view of its work and verified every file it claims: `aigw-client` 37 components over its
pinned checkout, `architecture-publisher` 55, `ddwg` 36, `ethos` 163, `filmkit` 140, `openai-responses-proxy` 57. No
run reported a problem.

The admissibility notices are unchanged in kind from the previous change's runs: components a model does not cite,
and plates whose reading misses `emptyShare` or `holes` at their limit. `architecture-publisher/zh` now admits its
`overview` plate, which the previous change recorded as refused with `plate_unfittable`; no view of any work is
refused.

## Workflow follow-up

- The archived head is proved with `ethos prove --full --execute`; that command cannot be a task here because the
  archived head exists only after the archive.
- The twelve works' builds and every page build run after the change lands: they write deliveries under the ignored
  `build/`, and the owner accepts them.
- The twelve checks' full output is kept at `build/evidence/migrate-to-model-version-5/check-<work>-<language>.out`.

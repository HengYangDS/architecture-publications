## Context

See [proposal.md](proposal.md). `.github/workflows/ci.yml` is compiled by the installed ETHOS common model
`.config/ci/verification.cue` from the parameters in `.config/ci/verification.toml` and the repository's
`.config/ci/pipeline.cue`. The repository pins ETHOS 0.2.0-beta.16, whose model still writes `if: always()`; the
fix is at ETHOS commit `70ea91da5`, on dev and main but in no tag yet (the next tag, v0.2.0-beta.17, is set for
2026-12-26).

## Goals / Non-Goals

**Goals:**

- The upload step runs only when the run was not cancelled and the verification report exists, as the fixed
  common model writes it.

**Non-Goals:**

- Changing the repository declaration or moving the ETHOS pin.
- Editing the generated workflow by hand, or forking the common model.

## Decisions

- **Project the file under the runtime built from `70ea91da5`.** A Work Lane runs
  `ethos hook install --runtime <installed runtime of 70ea91da5> --reason <why> --root <lane>`; ETHOS leaves a
  receipt in the Git common directory and keeps `CURRENT` on that runtime while the accepted pin and the lane
  ref last. `ethos lane project` then compiles with the fixed model.
  - Rests on: the runtime selection rules in `local-state.md`, the installed runtime of `70ea91da5` in the host
    store, and the preview patch changing one line.
  - Considered: waiting for v0.2.0-beta.17 and projecting after the pin moves; editing the workflow by hand.
  - Chosen because: the generated file is the same once a release carries the model, and a hand edit would be
    undone by the next projection.
- **Keep `if-no-files-found: error`.** The new condition skips the upload when the report is absent; when the
  report is present and the upload still finds nothing, the run should say so.

## Risks / Trade-offs

- While the receipt stands, this repository's commands run a development build of 0.2.0-beta.16 instead of the
  pinned release. The first transition after the pin or the lane ref changes deletes the receipt, and the pin
  decides again.
- The first hosted run after publication checks the new condition on a run that writes the report; a cancelled
  run or an earlier failing step no longer reaches the upload, which no run in this change exercises.

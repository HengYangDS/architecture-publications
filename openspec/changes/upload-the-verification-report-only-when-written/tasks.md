# Tasks

## 1. Projection

- [x] 1.1 Select the `70ea91da5` runtime for this lane with a receipt, and preview the projection. Done when
      `ethos lane project --json` names the runtime at `70ea91da5` and a patch that changes only the upload
      step's `if:` line.
- [x] 1.2 Apply the previewed patch after exact prewrite admission. Done when `ethos lane project --check`
      reports conforming.

## 2. Record

- [x] 2.1 Add the `Unreleased` bullet in `CHANGELOG.md`. Done when `mise run check` passes.

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket; after publication the hosted legs on
  `dev` verify the workflow.

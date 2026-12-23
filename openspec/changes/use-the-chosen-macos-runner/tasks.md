# Tasks

## 1. The runner

- [x] 1.1 `.config/ci/verification.toml` names `macos-latest` for the macOS leg, and `.github/workflows/ci.yml` is projected
      from it. Done when `ethos lane project --check` reports no drift and the workflow's matrix holds `ubuntu-24.04`,
      `ubuntu-24.04-arm` and `macos-latest`.
      (Met 2026-12-23: the check reads `conforming`; the workflow differs from `dev` in that one line.)

## 2. The record of the change

- [x] 2.1 The unreleased entry on hosted verification in `CHANGELOG.md` names the three legs as they stand. Done when
      `mise run check` passes.
      (Met 2026-12-23: 26 tests pass.)

## Workflow follow-up

- An independent review of the whole change precedes the archive. The full proof runs on the archived head under one host
  ticket; the head lands, `dev` and `main` are published to GitHub, and the lane is retired.

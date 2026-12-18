# Tasks

## 1. Declaration

- [x] 1.1 In `.config/ci/verification.toml`, set `[github] runners` to `ubuntu-24.04`, `ubuntu-24.04-arm` and
      `macos-26`, the explicit image of each platform `.config/mise/mise.lock` pins. Done when
      `ethos lane project --json` emits the matrix with those three values.
      — Done: the preview patch sets `matrix.os` to `ubuntu-24.04`, `ubuntu-24.04-arm` and `macos-26`.
- [x] 1.2 In `.config/ci/pipeline.cue`, extend `#Verification` with the `concurrency` group and cancel rule and
      with `persist-credentials: false` on the checkout, and record in comments why the checkout ref is the
      submitted head, why the supply is acquired with the cache off, and which platforms hosted CI runs. Done
      when `ethos lane project --check` reports drift against the committed workflow and the generated patch
      changes only the matrix, the concurrency block and the checkout's `with` map.
      — Done: `ethos lane project --check` reported `generated_projection_drift:.github/workflows/ci.yml`; the
      patch adds the `concurrency` block, replaces `macos-latest` with the three runners and adds
      `persist-credentials: false`, and changes nothing else; `cue fmt` left the file as written.

## 2. Projection and checks

- [x] 2.1 Apply the generated patch with `ethos lane project --patch <patch> --apply --authorize` after exact
      prewrite admission. Done when `ethos lane project --check` reports the projection conforming.
      — Done: the patch applied with `--apply --authorize --expect-head 3511a3e7` as one edit; the check then
      reported `pass conforming` with no gap.
- [x] 2.2 Run the local checks. Done when `mise run check` passes.
      — Done: `mise run check` passed after `mise run fix`: Prettier check matched, Taplo check passed, 24 tests
      passed.

## 3. Record

- [x] 3.1 Add the `[Unreleased]` bullet in `CHANGELOG.md`. Done when `npm run check` passes.
      — Done: the bullet is under `Unreleased` → `Changed`; `mise run check` passes.

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket; after publication the three hosted legs
  verify the new workflow on `dev` and `main`.

## Why

The 16 December review left five findings on the generated hosted workflow. `.config/ci/verification.toml` runs
it on `macos-latest` alone while `.config/mise/mise.lock` pins the tool supply for three platforms, so the Linux
x64 and Linux arm64 archives are locked but never acquired or verified by hosted CI. The workflow has no
concurrency rule, so each of two rapid pushes starts a full run beside the other. Its checkout leaves
`GITHUB_TOKEN` in `.git/config` for repository scripts to read. The declaration does not say why the checkout
checks out the submitted head rather than the merge commit, or why the mise action's cache is off.

## What Changes

- `.config/ci/verification.toml`: `[github] runners` lists the explicit image of each locked platform —
  `ubuntu-24.04` for Linux x64, `ubuntu-24.04-arm` for Linux arm64 and `macos-26` for macOS arm64 — in place of
  the floating `macos-latest`.
- `.config/ci/pipeline.cue`: extends the installed `#Verification` model with a `concurrency` group that a pull
  request and a `proposal/**` branch share across their runs and every other run holds alone, cancelling only a
  superseded `pull_request` run or a superseded push to a `proposal/**` branch, and with
  `persist-credentials: false` on the checkout. Its comments record that the checkout ref is the submitted
  head, that the locked supply is acquired with the cache off so every run verifies it again, and which
  platforms hosted CI runs.
- `.github/workflows/ci.yml` is regenerated from the declaration by `ethos lane project`.
- `CHANGELOG.md` records the change under `Unreleased`.

The upload step's `if: always()` and its `if-no-files-found: error` belong to the installed common model and
cannot be overridden from the repository; the design records that as an upstream ETHOS gap.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None: the hosted workflow is declared under `.config/ci/`, not in `openspec/specs/`.

## Impact

`.config/ci/pipeline.cue`, `.config/ci/verification.toml`, `.github/workflows/ci.yml`, `CHANGELOG.md`. The works,
the input check and the described repositories are unchanged.

Queue: maintenance.

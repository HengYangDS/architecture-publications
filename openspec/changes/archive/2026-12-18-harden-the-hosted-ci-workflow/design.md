## Context

See [proposal.md](proposal.md). Hosted GitHub verification is not edited by hand: `.github/workflows/ci.yml`
is compiled by the installed ETHOS common model `.config/ci/verification.cue` from the parameters in
`.config/ci/verification.toml` and the repository's `.config/ci/pipeline.cue`, and `ethos lane project` refuses a
commit while the generated file differs from the compiled one. The repository file is CUE that unifies into the
model's `#Verification` definition. It can add fields the model does not fix (a top-level `concurrency` block, a
key in a step's `with` map) and cannot change a concrete scalar the model already writes.

## Goals / Non-Goals

**Goals:**

- Hosted CI runs the portable full proof on each of the three platforms `.config/mise/mise.lock` pins, on
  explicit runner images.
- A superseded run is cancelled only where its head is superseded: a new commit of a pull request or a new push
  to a `proposal/**` branch. `dev`, `main` and tags keep every run.
- The workflow token is not left in the checkout for repository scripts to read.
- The source declaration records why the checkout ref is the submitted head and why the supply is acquired
  without a cache.

**Non-Goals:**

- Changing the ETHOS common model itself; another repository owns it and this repository does not edit installed
  product resources or fork the generated job.
- Changing the full proof, its gates or the locked supply.
- Caching the toolchain.

## Decisions

- **One leg per locked platform, on an explicit image.** `mise.lock` carries `linux-x64`, `linux-arm64` and
  `macos-arm64`; the matrix lists `ubuntu-24.04`, `ubuntu-24.04-arm` and `macos-26`. On 18 December 2026 GitHub
  documents `macos-latest` as macOS 26 arm64 and `ubuntu-latest` as Ubuntu 24.04 x64, and lists the arm64 Ubuntu
  labels for public repositories; the repository is public. A floating `-latest` label moves when GitHub repoints
  it, while an explicit image changes only by a commit here.
- **Concurrency cancels only superseded work.** GitHub keeps one pending run per concurrency group, and a new
  run in the group cancels a run already pending there even when `cancel-in-progress` is false; a group
  shared by pushes to `dev` would therefore drop an accepted head's run. The group is `github.workflow` and
  the pull-request number for a pull request, the ref for a push to `proposal/**`, and `github.run_id` for
  every other run, so `dev`, `main`, tags and manual runs each have a group of their own. `cancel-in-progress`
  is true for `pull_request` events and for pushes to `proposal/**` only, because each accepted or release
  head keeps its own proof record.
- **The checkout stays on the submitted head, without persisted credentials.** `ref` is the common model's
  `github.event.pull_request.head.sha || github.sha`: a pull request's evidence is bound to the commit that was
  submitted, not to the synthetic merge commit GitHub builds for the event. `persist-credentials: false` adds one
  key to the checkout's `with` map so the token is not written into `.git/config` before `mise run bootstrap` and
  `ethos prove --execute` run repository code; nothing after checkout pushes with git.
- **The supply stays uncached.** The mise action's `cache: false` and `mise install --locked` under
  `locked_verify_provenance = true` make every run download each locked archive and check its checksum and
  GitHub attestation. A cached toolchain would let an earlier run's download stand in for this run's
  verification, so the repository records the reason and leaves both settings as the model writes them.
- **Not chosen: a repository-owned workflow template (`kind = "copy"`).** The projection policy accepts a
  copied template, which could carry the upload-step fix too. It would copy the whole product verification job
  into this repository and end its updates with ETHOS releases; the common model stays the source and the
  repository extends only what the model leaves open.
- **Left to ETHOS: the upload step's condition.** The model writes `if: "always()"` and
  `"if-no-files-found": "error"` on the artifact upload as concrete values. When an earlier step fails or the
  job is cancelled, the report was never written, the upload still runs and fails with no files found, adding a
  second failure behind the first. CUE unification refuses a repository override of a concrete value, so the
  repository cannot close this finding inside its declaration. The fix belongs in ETHOS's common model, for
  example gating the upload on `!cancelled()` and a matching report. Once an ETHOS release carries that change,
  `ethos lane project` brings it here without a repository edit. Recorded for the upstream owner.

## Risks / Trade-offs

- The Linux legs run the full proof on Linux for the first time. The first hosted run after publication is
  their acceptance; a Linux-only gate failure leaves a red run on `dev` that a follow-up change must fix.
- Three legs per push triple the hosted minutes and runs. Standard runners are free for public repositories.
- A cancelled `proposal/**` run loses its evidence for the superseded head; that head is not a candidate for
  landing.
- The upstream upload-step gap stays open until an ETHOS release fixes it; nothing in this change changes what
  the job reports on a failed step beyond today's behaviour.

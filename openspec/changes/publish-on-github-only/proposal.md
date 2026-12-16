## Why

The owner decided on 2026-12-16 that this repository keeps GitHub alone and that its GitLab project is deleted.
Today every publication goes to both peers and every pushed branch runs a GitLab pipeline on this host's macOS
guest.

## What Changes

- `.ethos/release.toml` declares GitHub as the only publication peer.
- The CI declaration under `.config/ci/` and its projection policy name GitHub alone, and the generated
  `.gitlab-ci.yml` is removed through the projection.
- `CONTRIBUTING.md` says that `ethos publish` sends the accepted head to GitHub.
- `.github/workflows/ci.yml` takes the `jdx/mise-action` pin the projection now emits. The pin drifted on `dev`
  before this change, and ETHOS refuses a commit while a projection drifts.
- `CHANGELOG.md` records the change under `Unreleased`, `Changed`: `The repository publishes to GitHub alone; its
GitLab peer, pipeline and runner declarations are removed.`

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. No requirement names this repository's peers. The requirement that a work hosted on GitHub or GitLab states
its address once concerns the repositories the works describe, and stays.

## Impact

`.ethos/release.toml`, `.config/ci/`, `.config/checks/ci-projection/policy.toml`, `.gitlab-ci.yml`,
`CONTRIBUTING.md` and `CHANGELOG.md`. Outside the repository, after this change is published to GitHub: the local
clone's `gitlab` remote is removed and the GitLab project `dig/misc/tools/architecture/architecture-publications`
is deleted, once its branches and tags are confirmed identical to GitHub's. Out of scope: the other repositories
that publish to GitLab.

## Breaking Changes

**BREAKING** for anyone who reads this repository on GitLab: the project is deleted and its pipelines, merge
requests and release page go with it. GitHub holds the same branches, tags and the `v0.2.0` release.

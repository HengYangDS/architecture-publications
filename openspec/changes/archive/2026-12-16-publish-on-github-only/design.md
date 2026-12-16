## Context

See [proposal.md](proposal.md). ETHOS publishes to the peers `.ethos/release.toml` declares and generates each
peer's CI file from the declaration under `.config/ci/` through the projection policy. `.gitlab-ci.yml` is one of
those generated files, so it is removed with its declaration: once the projection no longer emits it, its
removal is admitted as a patch through `ethos lane prewrite --patch`, because `ethos lane project` writes only
the files it emits.

## Goals / Non-Goals

**Goals:**

- One publication peer, GitHub, and no GitLab peer, runner, supply check or pipeline in the repository.

**Non-Goals:**

- Changing how the works treat a described repository hosted on GitLab: the input check still derives the browse
  template from a `gitlab.com` address.
- Any other repository's peers. Two repositories on this host publish to GitLab alone and most to both.

## Decisions

- **Remove the peer at its declaration.** The peer, the runner, the supply check and the projection are four
  entries of one fact, that the repository publishes to GitLab; each is removed where it is declared, and the
  generated file goes with the projection that emitted it.
- **Delete the GitLab project only after this change is on GitHub.** Until then the project is the second copy of
  everything this change publishes. Before deleting it, its branches and tags are compared with GitHub's once more.

## Risks / Trade-offs

- GitHub becomes the only remote copy of the repository besides local clones. The owner accepted this when
  choosing to delete the project rather than archive it.
- The project's 100 or more pipeline records and its release page are lost. GitHub keeps the same release and its
  own run records.

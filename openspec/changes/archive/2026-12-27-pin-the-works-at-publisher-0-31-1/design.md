## Context

The root README's "Building and publishing" paragraph names the release the works are built with:
until now 0.30.0, as the earlier change `name-the-publisher-release-the-works-use` set it. The works
pin v0.30.0 as their described-repository revision, but Architecture Publisher has since released
0.31.1: the tag `v0.31.0` failed CI on the desktop reading floor and was never published, and the
fix went out as 0.31.1 from `b93a53e7` with the GitHub Release, the npm package and the Homebrew tap
all carrying 0.31.1.

## Goals / Non-Goals

**Goals:**

- The paragraph names 0.31.1 in its three places: the release the works are built with, the release
  Mise runs by name, and the `mise exec` example.

**Non-Goals:**

- Changing any work's described-repository pin or the architecture-publisher work's citations;
  that is a re-pin of its own.
- Changing the 0.27.0 sentence or the Typst sentence.

## Decisions

1. **Only the version the works are built with.** The 0.27.0 sentence keeps its meaning (the first
   release that accepts the guides' no-footer-panel request); the rest of the paragraph holds.

## Risks / Trade-offs

- [A later release supersedes it] → the next move updates the same three places and the changelog.

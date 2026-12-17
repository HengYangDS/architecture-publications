## Context

See [proposal.md](proposal.md). The root README's "Building and publishing" paragraph names the
publisher release the works need: the first release that accepts the guides' form (0.27.0), the
release the works are built with and that reads model format 5 (0.29.0), and the release Mise runs
by name when another is installed.

## Goals / Non-Goals

**Goals:**

- The paragraph names 0.30.0 as the release the works are built with.

**Non-Goals:**

- Moving any work, its pin or the input checks; changing the 0.27.0 sentence or the Typst sentence.

## Decisions

1. **Change only the version the works are built with.** The works pin v0.30.0, so the sentence and
   the `mise exec` example name 0.30.0. The 0.27.0 sentence stays because 0.27.0 is still the first
   release that accepts the guides' no-footer-panel request.

## Risks / Trade-offs

- [A later work moves to a newer release] → the README names the release the works are built with,
  which that re-pin updates; nothing else here needs a pin.

## Migration Plan

The Change lands on `dev` in its own lane. Rollback is the revert of its commits; no stored state
changes.

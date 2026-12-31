# Design: Pin the works at Architecture Publisher 0.32.0

## Context

The root README's "Building and publishing" paragraph names the release the works are built with:
0.31.1, as the earlier change `pin-the-works-at-publisher-0-31-1` set it. Architecture Publisher
released 0.32.0 on 2026-12-30 from `da6c5cef`. `archpub check --repo` under 0.32.0 passed for all
six works in both languages (12 models, evidence in `build/evidence/archpub-0-32-0/`), with only
the existing `line_row_untested` warnings and two new `citation_count_touches` warnings on the
English ETHOS model; no citation was refused.

## Goals / Non-Goals

**Goals:**

- The paragraph names 0.32.0 in its three places: the release the works are built with, the
  release Mise runs by name, and the `mise exec` example.

**Non-Goals:**

- Changing any work's described-repository pin or the architecture-publisher work's citations;
  that work already pins v0.32.0.
- Changing the 0.27.0 sentence or the Typst sentence.

## Decisions

1. **Only the version the works are built with.** The 0.27.0 sentence keeps its meaning (the first
   release that accepts the guides' no-footer-panel request); the rest of the paragraph holds.

## Risks / Trade-offs

- [A later release supersedes it] → the next move updates the same three places and the changelog.
- [The new `citation_count_touches` warning] → warning only, no citation refused; it does not block
  the check.

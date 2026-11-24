## Context

See [proposal.md](proposal.md). Archify 3.3.0 sets the panel unless a draft's `@meta` says `feedback_links=false`
(`explainer/render.mjs` in Architecture Publisher's Archify supply). The kit that applies and checks this Change lies
in the publisher's ignored `build/runtime/work/pub-panel-off/`.

## Goals / Non-Goals

**Goals:**

- No published page shows Archify's star prompt or feedback menu.

**Non-Goals:**

- The pages the publisher generates for works without a guide, which its queue item `page` decides.

## Decisions

1. The guides turn the panel off, not the publisher.
   - Rests on: the panel belongs to Archify's page; a guide is the author's draft and names its own `@meta`.
   - Considered: the publisher setting it for every guide, which overrides an author.
   - Chosen because: the works' authors decide their pages, and the decision is theirs to undo.
   - Applies to: the twelve guides.

## Risks / Trade-offs

- A work built with Architecture Publisher before 0.19.0 is refused for the argument; the changelog names the
  release to build with.

## Context

See [proposal.md](proposal.md). `archpub check --repo <checkout> --against v0.13.0`, run on 2026-11-29 02:1x with the
released Architecture Publisher 0.19.0, lists what the re-pin has to do (the Chinese model's worklist; the English
one's is the same):

| Work        | Release           | Commits (first parent) | Files in scope changed   | Citations the same, shifted, touched, gone | Components and relations to reread | Refused, uncovered |
| ----------- | ----------------- | ---------------------- | ------------------------ | ------------------------------------------ | ---------------------------------- | ------------------ |
| AIGW Client | v0.12.0 → v0.13.0 | 23                     | 6 of 254 modified; 1 new | 128, 45, 3, 0                              | 2 and 2                            | 0, 0               |

## Goals / Non-Goals

**Goals:**

- The work describes its pinned release, with every claim cited at it and every file in scope owned.
- No statement of the work says what its release no longer does.

**Non-Goals:**

- The guides' stated positions and sizes, which Architecture Publisher 0.20.0 and later set themselves: the
  publisher's queue item `page-figures` removes them once Archify's release allows it.
- How AIGW reads a Codex program's version and table: the work never described it, so the release's change to it is
  named in the history event only.

## Decisions

1. The procedure, the checker and the record of the re-pins of 2026-11-28 (`repin-two-works-at-their-latest-releases`).
   - Rests on: its decision 1 and those it names; an event's `at` is its tag's own date.
   - Applies to: the AIGW Client work.
2. v0.13.0 enters the timeline.
   - Rests on: the work's rule takes a release that changed what AIGW does for its users; v0.13.0 changes, as a breaking
     change, which models Codex's picker lists.
   - Applies to: the timeline and the history prose that counts it.

## Risks / Trade-offs

- [The Chinese drifts from the English] → Both languages hold the same citations at the same ranges; the check runs
  on each; a reader other than the writer reads what the move added or changed.
- [AIGW releases again before the lane lands] → The work step refuses a pin that is not its repository's latest
  release.

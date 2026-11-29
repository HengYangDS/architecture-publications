## Context

See [proposal.md](proposal.md). `archpub check --repo <checkout> --against <tag>`, run on 2026-11-29 19:2x with the
released Architecture Publisher 0.19.0, lists what the re-pin has to do (the Chinese model's worklist; the English
one's is the same):

| Work                   | Release           | Commits | Files in scope changed        | Citations the same, shifted, touched, gone | Components and relations to reread | Refused, uncovered |
| ---------------------- | ----------------- | ------- | ----------------------------- | ------------------------------------------ | ---------------------------------- | ------------------ |
| Architecture Publisher | v0.22.0 → v0.23.0 | 22      | 19 of 122 modified; 5 new     | 155, 63, 16, 0                             | 8 and 20                           | 0, 0               |
| Film Kit               | v0.36.0 → v0.38.0 | 164     | 51 of 196 modified; 1 deleted | 111, 77, 25, 0                             | 17 and 49                          | 0, 2               |

## Goals / Non-Goals

**Goals:**

- Each work describes its pinned release, with every claim cited at it and every file in scope owned.
- No statement of either work says what its release no longer does.

**Non-Goals:**

- The guides' stated positions and sizes, which Architecture Publisher 0.20.0 and later set themselves: the
  publisher's queue item `page-figures` removes them once Archify's release allows it.
- What the releases changed in their own tests and tooling, which neither work describes.

## Decisions

1. The procedure, the checker and the record of the earlier re-pins (`repin-two-works-at-their-latest-releases`).
   - Rests on: its decision 1 and those it names; an event's `at` is its tag's own date.
   - Applies to: both works.
2. Each release enters its work's timeline.
   - Rests on: each work's rule takes a release that changed what its system does for its users. Architecture
     Publisher 0.23.0 changes how plates are composed; Film Kit 0.37.0 and 0.38.0 change narration and the picture
     gate, and 0.37.1 changes what `check-picture` lets pass.
   - Applies to: the timelines and the history prose that counts them.
3. The Film Kit work states when narration is refused as `plan.py` decides it, not as `narrate.py`'s docstring says.
   - Rests on: at v0.38.0 the plan holds a node for a stale source check only through a source the node reads or
     only the check judges (`plan.py`), while the docstring still says "stale or refused". The work cites the plan;
     the stale docstring is Film Kit's to correct.
   - Applies to: the guide's source-check step and detail, and both models' refusal and summary.

## Risks / Trade-offs

- [The Chinese drifts from the English] → Both languages hold the same citations at the same ranges; the check runs
  on each; a reader other than the writer read what the move added or changed in each work.
- [A repository releases again before the lane lands] → The work step refuses a pin that is not its repository's
  latest release.

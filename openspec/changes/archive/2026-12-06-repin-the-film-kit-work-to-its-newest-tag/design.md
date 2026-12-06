## Context

See [proposal.md](proposal.md). `archpub check --repo <checkout> --against v0.44.1`, run on 2026-12-06 from 21:10 to
21:11 with the released Architecture Publisher 0.19.0, lists what the re-pin has to do (the Chinese model's worklist;
the English one's is the same):

| Work     | Release           | Commits | Files in scope changed           | Citations the same, shifted, touched, gone | Components and relations to reread | Refused, uncovered |
| -------- | ----------------- | ------- | -------------------------------- | ------------------------------------------ | ---------------------------------- | ------------------ |
| Film Kit | v0.41.0 → v0.44.1 | 414     | 75 of 213 modified and 2 deleted | 67, 101, 74, 0                             | 27 and 81                          | 0, 4               |

## Goals / Non-Goals

**Goals:**

- The work describes its pinned release, with every claim cited at it and every file in scope owned.
- No statement of the work says what its release no longer does.
- Every view's notes still hold every detail of its parts at five modules, in both languages.

**Non-Goals:**

- The guides' stated positions and sizes, which Architecture Publisher 0.20.0 and later set themselves.
- What the releases changed in their own tests and tooling, which the work does not describe.

## Decisions

1. The procedure, the checker and the record of the earlier re-pins (`repin-aigw-ddwg-and-film-kit-works-to-their-newest-tags`).
   - Rests on: its decision 1 and those it names; an event's `at` is its tag's own time.
   - Applies to: the work.
2. A changed or added description takes the short form of `shorten-the-film-kit-descriptions`.
   - Rests on: that Change's decisions 2 and 3: a statement keeps every condition under which it holds and gives up
     examples, further checks and lists a count carries, and the two languages state the same facts.
   - Applies to: every detail and summary the re-pin adds or changes; the view's fit is measured with `setBeside` from
     Architecture Publisher's part-notes lane, as that Change measured it.

## Risks / Trade-offs

- [The Chinese drifts from the English] → Both languages hold the same citations at the same ranges; the check runs
  on each; a reader other than the writer reads what the move added or changed.
- [A re-pinned detail no longer fits its view's notes] → The fit is measured in both languages before the work
  commit; a detail that runs over is shortened by decision 2, never by dropping a condition.
- [Film Kit releases again before the lane lands] → Before the work commit the pin is compared with the repository's
  latest release, and a later release joins this Change, as v0.44.1 did on 2026-12-06.

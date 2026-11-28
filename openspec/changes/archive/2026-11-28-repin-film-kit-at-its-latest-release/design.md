## Context

See [proposal.md](proposal.md). `archpub check --repo <checkout> --against v0.36.0`, run on 2026-11-28 23:59 with the
released Architecture Publisher 0.19.0, lists what the re-pin has to do (the Chinese model's worklist; the English
one's is the same):

| Work     | Release           | Commits | Files in scope changed   | Citations the same, shifted, touched, gone | Components and relations to reread | Refused, uncovered |
| -------- | ----------------- | ------- | ------------------------ | ------------------------------------------ | ---------------------------------- | ------------------ |
| Film Kit | v0.35.0 → v0.36.0 | 22      | 1 of 196 modified; 6 new | 139, 62, 9, 0                              | 1 and 0                            | 0, 6               |

## Goals / Non-Goals

**Goals:**

- The work describes its pinned release, with every claim cited at it and every file in scope owned or excluded by
  a stated rule.

**Non-Goals:**

- The guides' stated positions and sizes, which Architecture Publisher 0.20.0 and later set themselves: the
  publisher's queue item `page-figures` removes them once Archify's release allows it.
- The repository's own tooling (its ETHOS binding, its gate registry): outside the work's scope.

## Decisions

1. The procedure, the checker and the record of the re-pins of 2026-11-28 (`repin-two-works-at-their-latest-releases`).
   - Rests on: its decision 1 and those it names; an event's `at` is its tag's own date, which the re-pin's extract
     now prints (its review of 2026-11-28 found two events dated by their commit).
   - Applies to: the Film Kit work.
2. The `docs/` pages are excluded from coverage as documentation.
   - Rests on: the model's limits put the documentation outside the scope; `README.md` is excluded under `*.md` and
     cited; the pages hold no code.
   - Considered: owning them by a part, which would give text an owner it does not have.
   - Applies to: the six pages; the guide cites four of them.
3. v0.36.0 stays off the timeline.
   - Rests on: the work's rule takes a release that changed how a film is made; v0.36.0's changelog says it changes no
     engine code and no film's output, and only `VERSION` changed in scope.
   - Applies to: the timeline and the history prose, which now says why.
4. Nine rows of the term table name a file that uses the term.
   - Rests on: the second reader found that none of the nine terms is in `README.md` at either tag; the rows predate
     the re-pin, which re-pointed eleven other rows of the same table.
   - Chosen because: the table's column names the file that defines or uses the term, and the re-pin already opened
     it.
   - Applies to: `concepts.md`.

## Risks / Trade-offs

- [The Chinese drifts from the English] → Both languages hold the same citations at the same ranges; the check runs
  on each; a reader other than the writer reads what the move added or changed.
- [Film Kit releases again before the lane lands] → The work step refuses a pin that is not its repository's latest
  release.

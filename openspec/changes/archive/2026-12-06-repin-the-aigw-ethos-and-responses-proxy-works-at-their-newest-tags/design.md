## Context

See [proposal.md](proposal.md). `archpub check --repo <checkout> --against <tag>`, run on 2026-12-06 from 21:57 to
22:01 with the released Architecture Publisher 0.19.0, lists what each re-pin has to do (the Chinese worklist; the
English one is the same):

| Work                   | Release                  | Commits | Files in scope changed                        | Citations the same, shifted, touched, gone | Components and relations to reread | Refused, uncovered |
| ---------------------- | ------------------------ | ------- | --------------------------------------------- | ------------------------------------------ | ---------------------------------- | ------------------ |
| AIGW Client            | v0.14.1 → v0.16.0        | 46      | 22 of 270 modified; 4 new in a part's scope   | 137, 58, 1, 0                              | 8 and 12                           | 0, 0               |
| AIGW Client            | v0.16.0 → v0.17.0        | 17      | 16 modified; 4 new in a part's scope          | 144, 59, 4, 0                              | 5 and 11                           | 0, 0               |
| ETHOS                  | v0.2.0-beta.12 → beta.13 | 170     | 98 of 549 modified; 1 file in no part's scope | 109, 55, 5, 0                              | 25 and 36                          | 0, 1               |
| OpenAI Responses Proxy | v8.0.1 → v8.0.3          | 83      | 21 of 79 modified                             | 161, 34, 2, 0                              | 16 and 19                          | 0, 0               |

## Goals / Non-Goals

**Goals:**

- Each work describes its pinned release, with every claim cited at it and every file in scope owned.
- No statement of a work says what its release no longer does.
- No view's notes run over their column more than they did before the move.

**Non-Goals:**

- The Film Kit work's shorter descriptions, which are that work's own; the other works keep their form except where a
  release makes a statement untrue.
- What the releases changed in their own tests, tooling and development dependencies, which no work describes.

## Decisions

1. The procedure, the checker and the record of the earlier re-pins (`repin-the-film-kit-work-to-its-newest-tag`,
   `repin-the-publisher-and-aigw-works-to-their-newest-tags`).
   - Rests on: their decision 1 and those they name; an event's `at` is its tag's own time.
   - Applies to: the three works.
2. A description the move changes or adds keeps every condition and gives up examples, further checks and lists a
   count carries, the form the Film Kit work took on 2026-12-06.
   - Rests on: that Change's decision 2. The works are one product, and one plate's notes hold them alike.
   - Applies to: every detail and summary this move adds or changes; it does not rewrite what the move leaves alone.
3. A view's notes may not run over their column more than before the move, and a view that fits today still fits.
   - Rests on: the Film Kit work reached a five-module fit on 2026-12-06, while the AIGW work's English overview runs
     2.6 lines over and its adapters 0.6, already before this move. Making every view fit would be a shortening of
     its own, beyond a re-pin.
   - Applies to: each of the six models, measured with the publisher's part-notes `setBeside` at five modules.
4. ETHOS 0.2.0-beta.13 enters the ETHOS work's timeline by that work's own rule.
   - Rests on: the work's `{#p-history}` prose and `guide/history.timeline.json`; the release changed what the product
     does for its users.
   - Applies to: the timeline and the history prose that counts it.

## Risks / Trade-offs

- [The Chinese drifts from the English] → Both languages hold the same citations at the same ranges; the check runs
  on each; a reader other than the writer reads what the move added or changed in each work.
- [A repository releases again before the lane lands] → Before the work commit each pin is compared with its
  repository's latest release, and a later release joins this Change, as v0.44.1 joined the Film Kit re-pin on
  2026-12-06 and v0.17.0 joined this one the same day.
- [A new detail makes a view's notes overflow] → Measured before the work commit; a detail that runs over is
  shortened by decision 2, never by dropping a condition.

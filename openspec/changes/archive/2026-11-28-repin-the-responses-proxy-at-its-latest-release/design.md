## Context

See [proposal.md](proposal.md). `archpub check --repo <checkout> --against v8.0.1`, run on 2026-11-29 00:4x with the
released Architecture Publisher 0.19.0, lists what the re-pin has to do (the Chinese model's worklist; the English
one's is the same):

| Work                   | Release         | Commits | Files in scope changed | Citations the same, shifted, touched, gone | Components and relations to reread | Refused, uncovered |
| ---------------------- | --------------- | ------- | ---------------------- | ------------------------------------------ | ---------------------------------- | ------------------ |
| OpenAI Responses Proxy | v8.0.0 → v8.0.1 | 30      | 10 of 79 modified      | 128, 60, 5, 0                              | 7 and 10                           | 0, 0               |

## Goals / Non-Goals

**Goals:**

- The work describes its pinned release, with every claim cited at it and every file in scope owned.
- No statement of the work says what its release no longer does.

**Non-Goals:**

- The guides' stated positions and sizes, which Architecture Publisher 0.20.0 and later set themselves: the
  publisher's queue item `page-figures` removes them once Archify's release allows it.
- The repository's tooling (its ETHOS and OpenSpec pins, Mise, Nox): outside the work's scope.

## Decisions

1. The procedure, the checker and the record of the re-pins of 2026-11-28 (`repin-two-works-at-their-latest-releases`).
   - Rests on: its decision 1 and those it names; an event's `at` is its tag's own date.
   - Applies to: the proxy work.
2. The listener's call that closes idle upstream connections is drawn as a relation.
   - Rests on: `serving/server.py` at v8.0.1 imports the upstream transport and calls it from its service actions; the
     model keeps a relation where an import backs it.
   - Applies to: the model and the `request-path` view, the one view that holds both parts.
3. v8.0.1 enters the timeline.
   - Rests on: the work's rule takes a release that changed what a client or an operator meets; v8.0.1 refuses host
     spellings 8.0.0 admitted and answers a refused non-local request with a JSON body.
   - Applies to: the timeline and the history prose that counts it.

## Risks / Trade-offs

- [The Chinese drifts from the English] → Both languages hold the same citations at the same ranges; the check runs
  on each; a reader other than the writer reads what the move added or changed.
- [The proxy releases again before the lane lands] → The work step refuses a pin that is not its repository's latest
  release.

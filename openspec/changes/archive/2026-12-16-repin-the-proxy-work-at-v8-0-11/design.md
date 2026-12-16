## Context

See [proposal.md](proposal.md). `archpub check --repo <checkout> --against v8.0.11`, run with the released
Architecture Publisher 0.29.0 on 2026-12-17, lists 31 commits, 4 of the 79 files in scope modified (`VERSION`,
`pyproject.toml`, `relay/exchange.py`, `relay/responses.py`), and in each language 152 citations the same, 42 shifted
and 6 touched, with 3 components and 8 relations to reread, nothing refused or uncovered.

## Goals / Non-Goals

**Goals:** the work describes v8.0.11, with every claim cited at it and every file in scope owned.

**Non-Goals:** the timeline gains no event for 8.0.11, which changed only the publication peers and the pinned
supply. The retry log's new attempt count in 8.0.10 is a log line the guide does not show.

## Decisions

1. Move each shifted citation mechanically from the worklist; reread each touched one against v8.0.11 and change a
   sentence only where its source now says otherwise.
   - Rests on: the worklists in both languages, which agree.
   - Considered: rewriting the turn's steps from scratch.
   - Chosen because: only the cooldown step moved; every other step still agrees with its source.
2. Drop the `.gitlab-ci.yml` exclusion rather than keep it for a file that is gone: an exclusion names what the
   scope leaves out at the pin.
3. Give 8.0.10 a timeline event in the upstream-failures lane, and count it apart from the nine releases the history
   paragraph leaves out.
   - Rests on: the guide's rule that the timeline shows the releases that changed what a client or an operator meets;
     8.0.10 refuses a cooling origin's request before its body and now closes the connection.
   - Considered: leaving it out and carrying the change only in the turn's steps.
   - Chosen because: a client sees the refusal earlier and the connection closed, so the rule admits it.

## Risks / Trade-offs

- [The proxy releases again before this lane lands] → re-run the worklist against the newest tag before the proof.

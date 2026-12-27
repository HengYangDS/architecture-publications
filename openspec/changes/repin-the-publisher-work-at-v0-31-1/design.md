## Context

See [proposal.md](proposal.md). The work pins Architecture Publisher at v0.30.0 (`6163167a`); the latest
release is v0.31.1 (`b93a53e7`). The drift report (`archpub check --repo --against b93a53e7`) and the 0.31.0
and 0.31.1 changelog sections fix the scope; this file records the counts once measured.

## Goals / Non-Goals

**Goals:**

- The work describes v0.31.1 in both languages, with every claim cited at it and every file in scope owned.

**Non-Goals:**

- Any change to the described repository, and any re-pin of another work.

## Decisions

1. **Re-pin by the worklist first.** Move each shifted citation to the range the worklist gives; reread every
   touched one at the pin and change the sentence only where the source says otherwise.
2. **Own the files the release added, settle the ones it deleted.** Each new file in scope goes to the
   component whose claim the new file's role falls to; a deleted file leaves its claims.
3. **Rewrite the claims the release made false.** The release changed the page, the plates' grid, the cards,
   the delivery layout and the compositions, and retired `signature`; the model and the guide are corrected
   wherever they state the old behaviour.

## Risks / Trade-offs

- [The publisher releases again before this lane lands] → re-run the worklist against the newest tag before
  the proof.

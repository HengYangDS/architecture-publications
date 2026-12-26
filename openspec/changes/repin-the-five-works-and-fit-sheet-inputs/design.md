## Context

See [proposal.md](proposal.md). The sheet's schedule columns are fixed by the drawing style's
`plates.grid.sheet.block` (`number 36, item 118.5, kind 72, relation 190.5 pt`; `groups {parts: 2, relations: 2}`;
`rows.body 8`) and the inputs adapt to them; the publisher never takes a word's measure or carries a schedule on.

## Goals / Non-Goals

**Goals:** each of the twelve models pins its repository's latest release, every citation verifies at that pin,
and every model fits the fixed columns.

**Non-Goals:** no component, relation or view is added or removed, and no claim about behavior a release did not
change is rewritten.

## Decisions

1. Shorten each over-wide word in the input (`kinds.<id>.label`, component labels, relation labels) and the works
   that repeat it, never relax the sheet's fixed columns.
   - Rests on: the owner's decision of 2026-12-25 05:02, reaffirmed 2026-12-26 06:38.
2. Re-pin each work at its repository's latest release tag: move each shifted citation mechanically from the
   worklist, reread each touched citation and each changed component and relation, and change a claim only where
   the release made it false.
   - Rests on: the worklist `archpub check --against` prints for each language at the new tag.
   - Taken on 2026-12-26: filmkit released v0.53.0 at 08:54 after its worklist at v0.52.1 had passed, so the
     filmkit worklist was run again at v0.53.0 and the lane moved to that tag.
3. Record the re-pins and the shortened inputs in `CHANGELOG.md` `[Unreleased]` and each work's README.

## Risks / Trade-offs

- [A described repository releases again before this lane lands] → re-run each worklist against the newest tag
  before the proof.
- [A shortened word loses meaning] → keep the word that names the same thing in the work's term table; never
  invent a new term.

# Design

## Context

See `proposal.md` — Why. Two facts bound the approach:

- The changelog's Unreleased section is a chronological list: earlier bullets keep their wording after a later change
  alters the state they describe, and the current state lives in `README.md`. The version 4 bullet was added by a
  later, unrelated change (`53a58b1`), so a bullet is added rather than the earlier one rewritten.
- A changelog bullet is prose in this repository's own file; `mise run check` formats Markdown with Prettier and runs
  the input tests, and neither reads the changelog's claims.

## Goals / Non-Goals

**Goals**

- The changelog records the move to format version 5 with the same level of detail as the version 4 bullet.

**Non-Goals**

- Rewriting earlier bullets, whose statements were true when written and whose register the file keeps.
- Changing any model, guide, check or version number.

## Decisions

**Add a bullet and leave the version 4 bullet as it stands.** The file records changes in the order they happened and
keeps each entry's wording; rewriting an entry would erase what the version 4 move was. Alternative rejected: editing
the version 4 bullet in place, which would make the record claim the works never held version 4.

**No delta spec.** A changelog entry states no requirement and no check changes; the change declares `skip_specs`.

## Risks / Trade-offs

- **Two bullets in one section describe different format versions** → the later bullet names the move and the version
  the check refuses, so a reader reaching the end sees the current state; the earlier bullet stays as the record of
  the earlier move.

## Migration Plan

The change lands as one commit and is proved on the archived head. A rollback removes the bullet, which returns the
changelog to the state it was in at `21f5312`.

## Open Questions

None.

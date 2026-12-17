## Context

See [proposal.md](proposal.md). The full proof of the archived head `dffa01b` blocked on the `prose` gate: Vale
reported five findings, `Use 'ETHOS' instead of 'ethos'`, at `publications/ethos/concepts.md:29` and
`publications/filmkit/concepts.md:18,30,95,139`. Each line is a Source cell whose film name was a code span before
the archived change and is plain text now.

## Goals / Non-Goals

**Goals:** the two term tables pass the prose gate with the Source-column rule kept.

**Non-Goals:** no path, citation or translation changes; the Source-column rule itself is not reopened.

## Decisions

1. Write `ETHOS film` in plain text in the five Source cells, keeping the rest of each cell unchanged.
   - Rests on: the Vale Terms rule, which requires `ETHOS` in capitals; the Source-column rule of the archived
     change, which allows only paths at the pin in code spans, so the film's name stays plain text; and the opening
     of `publications/ethos/concepts.md`, which already writes "the ETHOS film".
2. Leave `CHANGELOG.md` untouched.
   - Rests on: the `[Unreleased]` bullet about the term tables already covers the form of a Source cell; this
     change corrects only the capitals of a name inside that form.

## Risks / Trade-offs

- [Vale flags another plain-text occurrence of the name] → the prose gate of the full proof is the check; the five
  flagged lines are the only plain-text occurrences the gate reported.

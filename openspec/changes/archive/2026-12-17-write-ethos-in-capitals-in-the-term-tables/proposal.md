## Why

The archived change `fix-term-tables-and-input-checks` rewrote the Source cells of the term tables so that a code
span in a Source cell is a path at the pin. In five Source cells the film, which used to be a code span, now stands
in plain text as `ethos-film`, in lower case. Vale's Terms rule requires `ETHOS` in capitals, so the full proof's
prose gate blocks on those five cells, and the behaviour gate does not run because it depends on prose.

## What Changes

- In the Source column of `publications/ethos/concepts.md` (the `effect` row) and `publications/filmkit/concepts.md`
  (the `tracked sources; sources`, `narration; narrator`, `picture` and `adapter` rows), the film is written
  `ETHOS film` in place of `ethos-film` in plain text. The file names after it are unchanged.

`CHANGELOG.md` is left untouched: the `[Unreleased]` bullet about the term tables already states that a code span in
a Source cell is a path at the pin and any other source is written without code spans. This change only corrects
the capitals of a name in plain text and adds no claim.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. No behaviour changes; `.openspec.yaml` sets `skip_specs: true`.

## Impact

`publications/ethos/concepts.md` and `publications/filmkit/concepts.md`, five table rows in total. The described
repositories are unchanged.

Queue: maintenance.

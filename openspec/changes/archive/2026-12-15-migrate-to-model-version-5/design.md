# Design

## Context

See `proposal.md` — Why. Three facts bound the approach:

- All twelve models declare `format: architecture-publisher.model` at `version: 4`. Architecture Publisher 0.29.0
  refuses each at `/version` with `model_invalid`, naming `archpub migrate <model> --out <file>`.
- `archpub migrate` writes its result into a new file — it refuses an existing path with `migrate_output_exists` — and
  always writes `style.json` in the output's directory, naming it from the model as `"style": "style.json"`. On the
  Chinese ETHOS work it reported `claims: 163`, `cited: 244`, `moved: []` and `stated: []`; the converted model differs
  from the version 4 original only in that the `palette` and the eight kinds' `icon` entries left it and `style` and
  `version: 5` entered it, and `style.json` holds that palette, those eight kinds and their icons.
- The input check (`npm test`) passes 18/18 on this head and invokes no publisher, so it sees neither the version
  refusal nor the style file.

## Goals / Non-Goals

**Goals**

- Every work's model is one the released publisher reads, in both languages, with its claims, citations, pins and text
  unchanged.
- The input check holds each work to the format the released publisher reads, so the next format move fails locally
  rather than at the publisher.

**Non-Goals**

- Accepting a delivery. Only the owner accepts one; this change prepares builds.
- Re-pinning any work to a newer revision of its source repository, or changing any cited line.
- Changing Architecture Publisher, or changing the shape version 5 defines.

## Decisions

**Convert each model with `archpub migrate`, not by editing its version number.** The tool writes the document shape
version 5 requires and reports the claims, cited files and moved or stated entries it carried; that report is the
evidence that the conversion moved no claim. Editing the number alone would leave the palette and icons inline and would
prove nothing. Alternative rejected: hand-conversion, which has no comparable report.

**Convert into a scratch directory outside the tracked tree and move both files into place.** `migrate` refuses an
existing output path, so it cannot write over its input; it also fixes the style's name and its own location beside the
output. The change therefore converts `model.json` into a scratch directory, then moves the converted model over the
original and the `style.json` beside it, which is the layout the model names. Alternative rejected: converting into the
tracked directory under a second name, which would leave a temporary model that a later step must clean up and that the
input check could mistake for a work's model.

**Hold the input check to version 5 and to the style pointer, not to the style's contents.** The version-5 format makes
`style` a required pointer, so a model that names no style is not in the format the publisher reads. The check asserts
that `style` is a non-empty string and that the file it names, inside the model's own directory, parses as JSON; it does
not read the palette or the kinds, which would duplicate a rule the publisher owns. Alternative rejected: leaving the
check at version 4, which would pass a migrated model that the publisher refuses and would let the next format move
arrive unseen.

**No delta spec.** The requirement "Each work is one pinned Architecture Model" says "a model that the current
Architecture Publisher reads" and nothing about a number; version 5 is that obligation at its current value. Its
scenarios keep their text, and the refused-cases scenario already covers "another format or version".

## Risks / Trade-offs

- **A page may look different once its palette and kinds come from a style file** → the style carries the palette and
  kinds the model held; a delivery built from the work is what a reviewer sees, and accepting it stays the owner's act.
- **The conversion may reorder a model's members** → `migrate` reports `moved` and `stated` entries; the change keeps a
  conversion only when `moved` is empty and records each `stated` entry.
- **The publisher may still refuse a view for plate fit** → that is a layout defect of one view, not a format one; the
  run records it against its work and this change does not fix it.

## Migration Plan

The change lands as one commit and is proved on the archived head. A rollback is the commit's revert: the models return
to version 4 and their style files have no reader, which is the state the released publisher refuses — so a rollback is
only a return to a known-broken state, and the forward path is the re-migration.

## Open Questions

None.

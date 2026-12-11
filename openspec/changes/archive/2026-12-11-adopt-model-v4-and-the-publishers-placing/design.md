# Design

## Context

See `proposal.md` — Why. Three facts bound the approach:

- All twelve models declare `format: architecture-publisher.model` at `version: 3`. Architecture Publisher
  0.26.0 refuses them at `/version` with `model_version_unsupported` and names `archpub migrate`.
- Architecture Publisher 0.25.0, which still reads version 3, refuses the same twelve models on
  `page_diagram_publisher_field`: 603 problems, whose field names are `pos` (166), `size` (166), `col` (124),
  `repository` (74), `row` (54), `layout` (10) and `width` (9). The rule entered the publisher on 2026-11-25 with
  `place-and-pin-a-guides-diagrams` and first shipped in v0.20.0.
- The input check (`npm test`) does not invoke the publisher, so it cannot see either refusal; it passed 18/18 on
  this head.

## Goals / Non-Goals

**Goals**

- Every work's model is one the released publisher reads, in both languages, with its claims, citations, pins and
  text unchanged.
- Every guide states only what the page's publisher does not compute: its content, its sources and its diagram
  members, never a position, a size, a grid coordinate or the repository.

**Non-Goals**

- Accepting a delivery. Only the owner accepts one; this change prepares builds.
- Re-pinning any work to a newer revision of its source repository, or changing any cited line.
- Changing Architecture Publisher itself, or adding a way for a guide to state placement again.

## Decisions

**Convert each model with `archpub migrate`, not by editing its version number.** The tool writes the document
shape version 4 requires and reports the claims, cited files and moved or stated entries it carried; its report is
the evidence that the conversion moved no claim. Editing the number alone would leave the rest of the document in
the old shape and would prove nothing. Alternative rejected: hand-conversion, which has no comparable report.

**Remove exactly the fields the check names, and nothing else.** The refusal reports one path per offending field,
relative to the diagram file: `<file>/meta/repository`, `<file>/components/<i>/pos`, `<file>/components/<i>/size`,
`<file>/types/<i>/row`, `<file>/types/<i>/col`, `<file>/entities/<i>/width` and `<file>/layout`. The change
deletes those keys from those files and re-runs the check until none remains, so the check's paths are the
authority on what the publisher sets and a field it does not name stays. Alternative rejected: rewriting the
guides by hand, which would risk dropping a statement the check never questioned.

**Leave the description and the input checks alone.** The input check cannot see this gap; widening it to invoke
the publisher would put a render into `npm test`. The gap is closed where it opens — in the works — and the
publisher's own check is the acceptance for it. Alternative rejected: teaching the input test to read the model
version, which duplicates a rule the publisher owns.

## Risks / Trade-offs

- **A page may place a figure differently once its guide states no placement** → this is the rule's intended
  effect; the delivery built from the guide is what a reviewer sees, and accepting it stays the owner's act.
- **A diagram may lose a field the check names but the page still wanted** → the fields are exactly those the
  publisher sets; the check names them by path, and after removal the same check must report none, which proves
  the publisher now owns all of them.
- **The conversion may reorder a model's members** → `archpub migrate` reports `moved` and `stated` entries; the
  change keeps a conversion only when that report has no `moved` entry, records each `stated` entry, and the input
  tests re-read every work.
- **A view the publisher now lays out itself may not fit at all** → the Chinese Architecture Publisher work's
  `overview` is refused with `plate_unfittable` once the model reads and no field is left for the publisher to
  honour, while its English counterpart with the same tiers and members lays out. That is a plate-fit defect of
  one view, not a model-format one: this change states it rather than fixing it, and it stays open against that
  work.

## Migration Plan

The change lands as one commit and is proved on the archived head. A rollback is the commit's revert: the models
return to version 3 and the guides to stating placement, which is the state that cannot pass the released
publisher's check — so a rollback is only a return to a known-broken state, and the forward path is the
re-migration.

## Open Questions

None.

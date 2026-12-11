# Tasks

## 1. Read the released model format

- [x] 1.1 Convert the twelve models to version 4 with `archpub migrate`, keeping a conversion only when its report has no `moved` entry and recording each `stated` entry. Done: all twelve `model.json` files declare `"version": 4`; the eight without a `stated` entry converted silently, and filmkit and openai-responses-proxy added `/palette/dye/3` (`#392124` and `#271c19`) to the palette the migration moved out of `edition`.
- [x] 1.2 Remove from every guide diagram file the keys `archpub check` names as the publisher's to set — `meta.repository`, a component's `pos` and `size`, an ERD type's `row` and `col`, an entity's `width`, and a top-level `layout`. Done: 603 keys removed across 78 files, the same number the check reported; `npm run check` passes 18/18, the version rule now stated at 4 with version 3 added to the refused cases.

## 2. Prove the works on the released publisher

- [x] 2.1 Check all twelve models against their pinned checkouts with 0.26.0's `archpub check`, in both languages. Done: the run and each problem it reported are recorded below.
- [x] 2.2 Run `npm run check` in the repository. Done: the formatters' checks pass and the eighteen input tests pass.
- [x] 2.3 Commit the change. Done: commit `2d2ad75` carries the twelve models, the seventy-eight guide files and the input check's version rule.

## What the twelve-model run reported

`publications/aigw-client/{en,zh}`, `publications/ddwg/{en,zh}`, `publications/ethos/{en,zh}`,
`publications/filmkit/{en,zh}`, `publications/openai-responses-proxy/{en,zh}` and
`publications/architecture-publisher/en`: no problem.

`publications/architecture-publisher/zh`: one problem, `plate_unfittable` at `/views/overview` — "No wrapping lays its
cards out within the body at the smallest step." Its English counterpart, with the same five tiers and ten members,
lays out. The check names no version problem and no publisher-set field for it.

## Workflow follow-up

- The archived head is proved with `ethos prove --full --execute`; that command cannot be a task here because the
  archived head exists only after the archive.
- The remaining eleven booklet builds and every page build run after the change lands: they write deliveries under
  the ignored `build/`, and the owner accepts them.
- The refused `overview` view of the Chinese Architecture Publisher work is its own subject: the view cannot be
  laid out at any type step or wrapping, which is a plate-fit defect rather than a model-format one. It is reported
  with the delivery and left out of this change's acceptance.

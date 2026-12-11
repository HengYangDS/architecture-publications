# Read the released model format and let the publisher place a guide's figures

## Why

Architecture Publisher 0.26.0, the release these works are accepted on, reads model format version 4 and refuses
a guide's diagram that states what the page's publisher sets. Every work here still holds a version 3 model, and
its guides still state positions, sizes, grid coordinates and the repository: no work in this repository passes
`archpub check --repo`, with 0.25.0 (all twelve models refused on `page_diagram_publisher_field`) or with 0.26.0
(all twelve refused on `model_version_unsupported`). None can be built into a delivery.

## What Changes

- Migrate each work's model, in both languages, to format version 4 with the publisher's own `archpub migrate`.
- Remove from each guide's diagram files the fields the publisher sets: `meta.repository`; a component's `pos`
  and `size`; an ERD type's `row` and `col`; an entity's `width`; and a diagram's top-level `layout`.
- Leave every other statement of the models and guides as it is: no claim, citation, title, summary, text or
  pin changes.

## Capabilities

### New Capabilities

None. No capability is introduced.

### Modified Capabilities

None. This restores the existing requirement "Each work is one pinned Architecture Model" of
`publication-inputs` — the model must be one the current Architecture Publisher reads — without changing any
requirement's text.

## Impact

Twelve model files and 78 guide diagram files under `publications/`. No publisher code, no publisher
configuration, no source repository and no description text.

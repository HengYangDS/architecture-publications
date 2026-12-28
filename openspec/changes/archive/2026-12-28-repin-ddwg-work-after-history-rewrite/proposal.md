# Proposal: Re-pin the Data Department Work Guidelines work after the history rewrite

## Why

The Data Department Work Guidelines repository was rebuilt and published: its `dev` and `main` both
stand at `383e72d3`, 55 tags were pushed, and the 1,326-pair commit map
`build/evidence/dr0024-rewrite-prep/commit-map.json` names the rewritten commit of each old one.
This repository's `ddwg` work pins v11.2.0 at `938985fa903b9c2301e12ee76c384e5d4ce84349`, which
the map sends to `983a4a6950b6b5ef3f0464f1bf69e7e96e86d5ce`; the rewritten commit carries tag
`v11.2.0`.

## What Changes

- Move the `ddwg` work's pinned revision from `938985fa903b9c2301e12ee76c384e5d4ce84349` to
  `983a4a6950b6b5ef3f0464f1bf69e7e96e86d5ce` in `en/model.json` and `zh/model.json`.
- Replace the short pin `938985fa` with `983a4a69` in `README.md`, `concepts.md`,
  `en/guide/guide.archify.md` and `zh/guide/guide.archify.md`.
- Record the move under `Unreleased` in `CHANGELOG.md`.

**BREAKING**: none. The rewrite changed only commit identities inside the source; the cited files
and line ranges keep their places.

Out of scope: any other work's pin; the Lane's retirement, which follows landing.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The pin is source provenance; `.openspec.yaml` sets `skip_specs: true`.

## Impact

`publications/ddwg/{en,zh}/model.json`, `publications/ddwg/README.md`,
`publications/ddwg/concepts.md`, `publications/ddwg/{en,zh}/guide/guide.archify.md`, `CHANGELOG.md`.

# Proposal: Re-pin the Architecture Publisher work at v0.32.0

## Why

A work follows its repository's latest release. Architecture Publisher released v0.32.0 on
2026-12-30 while this work pins v0.31.1 (`b93a53e7`). v0.32.0 redraws the repository section's four
pages as figures: a structure tree, the opened part's citing relations, the history's serpentine
river and the change page's cards. Models gain the optional `history` and `changes` lists, with
`model_history_release_unknown` and `model_changes_part_unknown` refusing a tag or a part they
cannot resolve (CHANGELOG `0.32.0`).

## What Changes

- The work pins v0.32.0 (`da6c5cef6cccdde8d71a83100d0d3dbd40a7af6f`) in both languages: every
  citation the release shifted or moved is moved and every touched one reread.
- The guides state the redrawn repository section and the re-pin counts of this move; the history
  counts up to 0.32.0 and its timeline gains the new event.
- `CHANGELOG.md` `Unreleased` records the re-pin.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `archpub check --repo` verifies every citation at the new pin.

## Impact

`publications/architecture-publisher/`: the models, the guides with their class and timeline files,
the README and the term table; `CHANGELOG.md`. The described repository is unchanged.

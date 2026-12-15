# Require every change to state its changelog record

## Why

`CHANGELOG.md` says every notable change to this repository is documented in it, and `openspec/config.yaml` gives
each artifact the rules that keep it true. Neither says when a change declares its own bullet. Change
`migrate-to-model-version-5`, landed at `a1e134d`, rewrote the README's format sentence and all twelve models and
added no bullet; the omission surfaced only in review after the change was archived, and a second change,
`record-model-version-5`, had to record it. The proposal is the artifact where scope is declared, so the missing
rule belongs there.

## What Changes

- Add one rule to the `proposal` artifact in `openspec/config.yaml`: the proposal states the `[Unreleased]` bullet
  the change adds to `CHANGELOG.md`, or why the change leaves that file untouched.

Nothing else changes: no model, guide, description, check or capability.

## Capabilities

### New Capabilities

None. No capability is introduced.

### Modified Capabilities

None. The rule governs how a proposal is written; no requirement or check changes.

## Impact

`openspec/config.yaml` alone.

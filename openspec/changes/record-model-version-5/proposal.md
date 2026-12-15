# Record the model format the works now hold

## Why

The changelog's Unreleased section states that the twelve models are in format version 4 and that the input check
refuses version 3. Change `migrate-to-model-version-5`, landed at `21f5312`, has moved them to version 5, with each
model's palette and kinds' icons in a `style.json` beside it, and the input check now refuses version 4. The file
says that all notable changes to this repository are documented in it, and no bullet records this one.

## What Changes

- Add one bullet to the Unreleased section of `CHANGELOG.md` that records the move to format version 5, the style file
  beside each model, and the version the input check refuses.

Nothing else changes: no model, guide, description or check.

## Capabilities

### New Capabilities

None. No capability is introduced.

### Modified Capabilities

None. The change adds a record; no requirement or check changes.

## Impact

`CHANGELOG.md` alone.

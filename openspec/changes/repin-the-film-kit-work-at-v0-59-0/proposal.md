# Proposal: Re-pin the Film Kit work at v0.59.0

## Why

A work follows its repository's latest release. Film Kit released v0.59.0 on 2026-12-30 while
this work pins v0.58.0 (`c2c28d18`). v0.59.0 lets the sound gate compare a retaken thought on the
soundtrack with the previous edition's take (`[sound.previous]`), has `filmkit edit` report the
picture words an edit leaves behind, and adds a research page naming the sources of the engine's
threshold lines.

## What Changes

- The Film Kit work pins v0.59.0 (`80e760eb82d78ad647191f6e3ed0ed1701343252`) in both languages:
  every citation the release shifted is moved and the touched one reread.
- The new `src/filmkit/narration/picture_words.py` joins Auditions and edits; the model and the
  guides describe the previous-edition sound comparison and the picture-words report; the history
  counts up to 0.59.0 and its timeline gains the new event.
- `CHANGELOG.md` `Unreleased` records the re-pin.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `archpub check --repo` verifies every citation at the new pin.

## Impact

`publications/filmkit/`: the models, the guides with their timeline files, the README and the
term table; `CHANGELOG.md`. The described repository is unchanged.

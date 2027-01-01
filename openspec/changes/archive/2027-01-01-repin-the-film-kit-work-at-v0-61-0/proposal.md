# Proposal: Re-pin the Film Kit work at v0.61.0

## Why

A work follows its repository's latest release. Film Kit released v0.61.0 on 2026-12-31 while
this work pins v0.59.0 (`80e760eb`). v0.60.0 adds the flow primitive to the shared drawing
library and makes the motion audit sweep a flow on a moving way over every phase of its clock;
v0.61.0 states the host's memory at both ends of a run record and names in `CONTRIBUTING.md` the
checks to run before archive and the three places a drawing-library module is entered.

## What Changes

- The Film Kit work pins v0.61.0 (`8fc274a8aed45dded7d39bc2f4cf5bc16c320532`) in both languages:
  every citation the release shifted is moved and every touched one reread.
- The guide states the memory reading in the run record, the flow sweep in the motion audit and
  the contributing checks; the history gains the 0.60.0 and 0.61.0 events.
- `CHANGELOG.md` `Unreleased` records the re-pin.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `archpub check --repo` verifies every citation at the new pin.

## Impact

`publications/filmkit/`: the models, the guides with their JSON diagrams, the README and the
term table; `CHANGELOG.md`. The described repository is unchanged.

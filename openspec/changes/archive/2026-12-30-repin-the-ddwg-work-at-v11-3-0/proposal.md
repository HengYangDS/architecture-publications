# Proposal: Re-pin the DDWG work at v11.3.0

## Why

A work follows its repository's latest release. The Data Department Work Guidelines released
v11.3.0 on 2026-12-30 while this work pins v11.2.0 (`983a4a69`). v11.3.0 adds the maintainer guide
review and improve the repository, applies the decided history rewrite on both Forges with its
rewritten history map under `docs/reference/`, states the evidence-bounded use claim the task map
routes to, gives each rule one live statement, records DR-0014 and the renamed publication
requirement, moves the prove-and-land procedure into `docs/guides/land-and-publish.md`, and runs
ETHOS 0.3.0-beta.3.

## What Changes

- The DDWG work pins v11.3.0 (`fb6e07b77f747913f0c09b51bfafa8a8e80decb1`) in both languages:
  every citation the release shifted is moved and every touched one reread.
- The four new files under `docs/reference/` join the Decision records component; the guide
  gains sources for the task-map rules in `openspec/config.yaml` and the 11.3.0 Changelog section;
  the claims the release changed are corrected in the models, the guides, the README and the term
  table, and the history counts up to 11.3.0 with a new timeline event.
- `CHANGELOG.md` `Unreleased` records the re-pin.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `archpub check --repo` verifies every citation at the new pin.

## Impact

`publications/ddwg/`: the models, the guides with their timeline files, the README and the
term table; `CHANGELOG.md`. The described repository is unchanged.

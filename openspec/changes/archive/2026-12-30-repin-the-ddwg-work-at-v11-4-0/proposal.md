# Proposal: Re-pin the DDWG work at v11.4.0

## Why

A work follows its repository's latest release. The Data Department Work Guidelines released
v11.4.0 on 2026-12-31 while this work pins v11.3.0 (`fb6e07b7`). v11.4.0 moves the eight policy
topics under `docs/governance/`, adds the consumer and ETHOS request records under
`docs/reference/`, splits the verification specification into requirements for installed proof
and repository code, renames four headings, moves the Skill's reading procedure to a reference
file, and moves the CI supply to Mise 2026.12.21.

## What Changes

- The DDWG work pins v11.4.0 (`83dfcf850fe12c2837865de20e1853eaedfe552d`) in both languages:
  every citation the release moved or shifted is moved and every touched one reread.
- The eight topic components and the six topic-to-charter relations name their files under
  `docs/governance/`; `docs/governance/README.md` joins the task map; the three new files
  (`docs/reference/consumers.md`, `docs/reference/ethos-requests.md`,
  `.agents/skills/data-department-work/references/reading-a-release.md`) join their existing
  components; the guide gains the 11.4.0 Changelog section and its history names v11.4.0.
- `CHANGELOG.md` `Unreleased` records the re-pin.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `archpub check --repo` verifies every citation at the new pin.

## Impact

`publications/ddwg/`: the models, the guides with their timeline files, the README and the
term table; `CHANGELOG.md`. The described repository is unchanged.

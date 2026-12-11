## Why

An agent entering this repository reads `AGENTS.md` first. That file names
ETHOS and OpenSpec and nothing of the repository's own rules: what a work
holds, how a model is checked against its source, that a delivery stays
outside, and which commands check the inputs. A session that entered from it
had to ask where those rules are (relayed to the holder on 2026-12-11).

## What Changes

- `AGENTS.md` names `CONTRIBUTING.md` as the guide to read before changing a
  work, and the local checks `mise run check` and `mise run fix`, with
  `npm test` checking the inputs alone.
- `AGENTS.md` states the write contract it relied on implicitly: a passing
  `ethos lane prewrite` for the exact paths, the active Change's `tasks.md` as
  the only checklist, and other agents' work and captured evidence preserved.

Out of scope: `CONTRIBUTING.md` itself, the works, their pins and the input
checks, and every ETHOS or OpenSpec declaration.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The entry file changes what it points at; no repository capability's
behavior or contract changes, so `.openspec.yaml` sets `skip_specs: true`.

## Impact

`AGENTS.md` only.

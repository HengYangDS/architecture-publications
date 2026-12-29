# Design: Re-pin the ETHOS work at v0.3.0-beta.3

## Context

The work pins v0.2.0 at `74caf681a35a70ac1c56cacdc9f4b3eb17e15ee6`. ETHOS released 0.3.0-beta.1 on
2026-12-24, 0.3.0-beta.2 on 2026-12-27 and 0.3.0-beta.3 on 2026-12-28; the range
`v0.2.0..v0.3.0-beta.3` holds 8,896 commits. `archpub check --repo --against 0c8543b5` reports: 90
of 574 owned files modified, none deleted or added; 53 citations shifted, 7 touched, 121 same; one
file in scope uncovered (`src/ethos/application/forge.py`); no refused citation.

## Goals / Non-Goals

**Goals:**

- The work pins v0.3.0-beta.3 (`0c8543b50693e5e988f743cf3d3253cd78ad42cd`) and every citation
  resolves there.
- The claims the releases made false are corrected; the new file is owned by a component.

**Non-Goals:**

- Changing any component boundary or view the releases do not change.
- Re-pinning any other work.

## Decisions

### 1. Shifted citations move mechanically; touched ones are reread

The 53 shifted citations move by the drift worklist's `at` range in both languages: 15 `@source`
lines in each guide, 37 sources in `history.timeline.json` and 1 in `lane.lifecycle.json`. The 7
touched citations are reread at the new pin: the host store, the hook entry point, the proof and
the hosted-run reader.

### 2. `src/ethos/application/forge.py` joins Peer publication

The file is the application service for `ethos forge target|job show|job retry`; it calls
`src/ethos/adapters/mutation/publication/forge.py` and `jobs.py` and joins `publication`, which
owns `src/ethos/application/publication/` and those adapters.

### 3. History counts the releases up to 0.3.0-beta.3

The timeline gains events for 0.3.0-beta.1, 0.3.0-beta.2 and 0.3.0-beta.3, each citing its
CHANGELOG section; the guide's history paragraph names 0.3.0-beta.3 and the pinned release
citation moves to the 0.3.0-beta.3 section.

## Risks / Trade-offs

- A claim touched by the releases could stay stale -> every touched citation is reread and the
  `archpub check --repo` at the new pin must report nothing refused.

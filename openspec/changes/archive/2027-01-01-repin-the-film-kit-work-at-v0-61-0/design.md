# Design: Re-pin the Film Kit work at v0.61.0

## Context

The work pins v0.59.0 at `80e760eb82d78ad647191f6e3ed0ed1701343252`. Film Kit released v0.60.0
and v0.61.0 on 2026-12-31; `v0.59.0..v0.61.0` is 26 commits changing `src/filmkit/graph/records.py`,
`src/filmkit/graph/runs.py`, `src/filmkit/narration/converge.py`, `src/filmkit/picture/gates.py`,
`src/filmkit/picture/headless-composition.mjs`, `src/filmkit/picture/motion-audit.mjs`,
`src/filmkit/review/motion.py`, `CONTRIBUTING.md`, `docs/install.md`,
`openspec/specs/picture-motion/spec.md`, `openspec/specs/run-records/spec.md` and `VERSION`, and
adding `src/filmkit/picture/motion-audit/flows.mjs` and
`src/filmkit/picture/library/drawing/flows.js`. The drift report gives the exact worklist: 127
shifted, 3 touched (`readme-install`, `records-doc`, `runs-doc`), 0 refused, 0 uncovered.

## Goals / Non-Goals

**Goals:**

- The work pins v0.61.0 (`8fc274a8aed45dded7d39bc2f4cf5bc16c320532`) and every citation resolves
  there.
- The changed claims are described.

**Non-Goals:**

- Changing any component boundary or view the release does not change.
- Re-pinning any other work.

## Decisions

### 1. Shifted citations move mechanically; touched ones are reread

The drift worklist's `at` ranges move the 127 shifted citations, mostly the Changelog sections
pushed down by the two new release sections. The three touched citations are reread at v0.61.0:
`records-doc` moves to 1:22 and `runs-doc` to 1:39 as their module docstrings grew a line, and
`readme-install` keeps 22:34 with its tag example now v0.61.0.

### 2. History counts the releases up to 0.61.0

The timeline gains events `v0600` and `v0610` and the guide's history paragraph names v0.61.0;
`changelog-0600` and `changelog-0610` cite their sections.

## Risks / Trade-offs

- A claim touched by the release could stay stale -> every touched citation is reread and the
  `archpub check --repo` at the new pin must report nothing refused.

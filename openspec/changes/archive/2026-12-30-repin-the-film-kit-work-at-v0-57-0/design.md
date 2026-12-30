# Design: Re-pin the Film Kit work at v0.57.0

## Context

The work pins v0.55.0 at `d0de51dcd9108d20b4e9c8b45758b888b6f059eb`. Film Kit released v0.55.1,
v0.56.0 and v0.57.0 on 2026-12-29; `v0.55.0..v0.57.0` is 35 commits. `archpub check --repo
--against 503cfe84` reports, in both languages: 28 of 249 owned files modified, none deleted or
added; 123 citations shifted, 7 touched, 151 same; nothing refused and nothing uncovered.

## Goals / Non-Goals

**Goals:**

- The work pins v0.57.0 (`503cfe84c81d08098505942fbfd9eeb615c458f7`) and every citation resolves
  there.
- The claims the releases made false are corrected and the new behaviours are described.

**Non-Goals:**

- Changing any component boundary or view the releases do not change.
- Re-pinning any other work.

## Decisions

### 1. Shifted citations move mechanically; touched ones are reread

The 123 shifted citations in each language move by the drift worklist's `at` range: 60 `@source`
lines in the guide and the JSON sources in `history.timeline.json` (57), `records.erd.json` (3),
`take.lifecycle.json` (2) and `parts.architecture.json` (1). The 7 touched citations are reread at
the new pin: `readme-install` keeps `docs/install.md` 22:34 (only the example tag changes),
`check-doc` moves to `check.py` 1:76, `gate-doc` to `gates.py` 1:60, `gate-check` and its
`parts.architecture.json` source to `gates.py` 547:713, `equivalence-doc` keeps 1:41 and
`detail-audit-doc` moves to `detail-audit.mjs` 1:17.

### 2. The guide states the three new behaviours

The guide's picture gate and picture proof lines name the edition's picture values as bound by
the gate record and the caption proof (`picture_values_sha256`); the check section names the
`chapter-pause` question and the `[picture] chapter_hold` declaration; the context section names
a film's own `languages/<code>.toml` declarations.

### 3. History counts the releases up to 0.57.0

The timeline gains events `v551`, `v560` and `v570` and the guide's history paragraph names the
three releases; `changelog-0551`, `changelog-0560` and `changelog-0570` cite their sections.

## Risks / Trade-offs

- A claim touched by the releases could stay stale -> every touched citation is reread and the
  `archpub check --repo` at the new pin must report nothing refused.

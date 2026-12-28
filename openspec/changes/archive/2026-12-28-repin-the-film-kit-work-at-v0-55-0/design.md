# Design: Re-pin the Film Kit work at v0.55.0

## Context

The work pins v0.53.0 at `df2e7f6d2cff296203547aecfec66e6317ff2f65`. Film Kit released v0.54.0 on
2026-12-27 and v0.55.0 on 2026-12-28; `v0.53.0..v0.55.0` is 51 commits. `archpub check --repo
--against d0de51dc` reports: 20 of 247 owned files modified, none deleted or added; 117 citations
shifted, 9 touched, 151 same; two files in scope uncovered (`src/filmkit/picture/native-plan.mjs`,
`src/filmkit/picture/values.py`); no refused citation.

## Goals / Non-Goals

**Goals:**

- The work pins v0.55.0 (`d0de51dcd9108d20b4e9c8b45758b888b6f059eb`) and every citation resolves
  there.
- The claims the release made false are corrected; the new files are owned by components.

**Non-Goals:**

- Changing any component boundary or view the release does not change.
- Re-pinning any other work.

## Decisions

### 1. Shifted citations move mechanically; touched ones are reread

The 117 shifted citations move by the drift worklist's `at` range in both languages: 59 `@source`
lines in each guide and the JSON sources in `context.architecture.json` (1), `records.erd.json` (1),
`parts.architecture.json` (1) and `history.timeline.json` (55). The 9 touched citations are reread
at the new pin; the guide's claims about the renderer, the render receipt and the picture values
are corrected where v0.54.0 and v0.55.0 changed them.

### 2. The two uncovered files join the component that owns their neighbours

`src/filmkit/picture/native-plan.mjs` plans the groups a render draws; it joins `native-renderer`
beside `native-canvas.mjs` and `renderer.py`. `src/filmkit/picture/values.py` reads an edition's
picture values from `content/<code>/picture.json` and its language's `[picture]` values; it joins
`film-and-editions`, which owns the language declarations and places.

### 3. History counts the releases up to 0.55.0

The timeline gains events `v540` and `v550` and the guide's history paragraph names v0.54.0 and
v0.55.0; `changelog-0540` and `changelog-0550` cite their sections.

## Risks / Trade-offs

- A claim touched by the release could stay stale -> every touched citation is reread and the
  `archpub check --repo` at the new pin must report nothing refused.

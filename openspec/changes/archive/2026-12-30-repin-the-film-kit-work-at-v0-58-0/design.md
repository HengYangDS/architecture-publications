# Design: Re-pin the Film Kit work at v0.58.0

## Context

The work pins v0.57.0 at `503cfe84c81d08098505942fbfd9eeb615c458f7`. Film Kit released v0.58.0 on
2026-12-30; `v0.57.0..v0.58.0` is 10 commits. `archpub check --repo --against c2c28d18` reports, in
both languages: 5 of 249 owned files modified, none deleted; one new file
(`src/filmkit/review/text_review.py`) taken by the Review component's directory rule; 124 citations
shifted, 4 touched, 161 same; nothing refused and nothing uncovered.

## Goals / Non-Goals

**Goals:**

- The work pins v0.58.0 (`c2c28d18e3220421fc743faea6c14395ac43f925`) and every citation resolves
  there.
- The claims the release changed are corrected and the text review gate is described.

**Non-Goals:**

- Changing any component boundary or view the release does not change.
- Re-pinning any other work.

## Decisions

### 1. Shifted citations move mechanically; touched ones are reread

The 124 shifted citations in each language move by the drift worklist's `at` range: 63 `@source`
lines in the guide and the JSON sources in `history.timeline.json` (60) and `parts.architecture.json`
(1). The 4 touched citations are reread at the new pin: `readme-layout` moves to
`docs/film-layout.md` 11:30, `readme-install` keeps `docs/install.md` 22:34 (only the example tag
changes), `narrate-gate` moves to `narrate.py` 8:13, and the `context.architecture.json` source on
`docs/film-layout.md` moves to 13:30.

### 2. The guide states the text review gate

The narration steps and the check callout name the gate: a film declaring `[text_review] required
= true` narrates an edition only while `content/review/text-review.json` holds a `pass` entry for
the current script, and a dry run is not refused. The new source `text-review-doc` cites
`src/filmkit/review/text_review.py` 1:11.

### 3. History counts the release up to 0.58.0

The timeline gains event `v580` and the guide's history paragraph names v0.58.0; `changelog-0580`
cites its section.

## Risks / Trade-offs

- A claim touched by the release could stay stale -> every touched citation is reread and the
  `archpub check --repo` at the new pin must report nothing refused.

# Design: Re-pin the Film Kit work at v0.59.0

## Context

The work pins v0.58.0 at `c2c28d18e3220421fc743faea6c14395ac43f925`. Film Kit released v0.59.0 on
2026-12-30; `v0.58.0..v0.59.0` is 22 commits. `archpub check --repo --against 80e760eb` reports, in
both languages: 8 of 250 owned files modified, none deleted; one new file
(`src/filmkit/narration/picture_words.py`) uncovered; 123 citations shifted, 1 touched, 168 same;
nothing refused.

## Goals / Non-Goals

**Goals:**

- The work pins v0.59.0 (`80e760eb82d78ad647191f6e3ed0ed1701343252`) and every citation resolves
  there.
- The claims the release changed are corrected and the two new behaviours are described.

**Non-Goals:**

- Changing any component boundary or view the release does not change.
- Re-pinning any other work.

## Decisions

### 1. Shifted citations move mechanically; the touched one is reread

The 123 shifted citations in each language move by the drift worklist's `at` range: 62 `@source`
lines in the guide and the 61 JSON sources in `history.timeline.json`. The one touched citation,
`readme-install`, keeps `docs/install.md` 22:34: only the example tag changes.

### 2. The new module joins Auditions and edits

`src/filmkit/narration/picture_words.py` reads the quoted phrases of a film's picture modules
that a script edit's changed segment no longer says; `filmkit.narration.script_edits` calls it,
so it joins `auditions` beside `script_edits.py`. The guide states the sound gate's comparison
of a retaken thought with the edition's previous sound gate record (`[sound.previous]`,
`previous_margin_db`, 0.3 dB where the film states none) and the picture-words report; the new
source `picture-words-doc` cites `picture_words.py` 1:10.

### 3. History counts the release up to 0.59.0

The timeline gains event `v590` and the guide's history paragraph names v0.59.0; `changelog-0590`
cites its section.

## Risks / Trade-offs

- A claim touched by the release could stay stale -> the touched citation is reread and the
  `archpub check --repo` at the new pin must report nothing refused.

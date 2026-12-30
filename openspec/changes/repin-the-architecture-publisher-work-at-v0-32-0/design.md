# Design: Re-pin the Architecture Publisher work at v0.32.0

## Context

The work pins v0.31.1 at `b93a53e75a59f11a5395a48f1ba571b1abe0bcc5`. Architecture Publisher
released v0.32.0 on 2026-12-30 at `da6c5cef6cccdde8d71a83100d0d3dbd40a7af6f`;
`v0.31.1..v0.32.0` is 69 commits. `archpub check --repo --against da6c5cef` reports, in both
languages: 19 of 166 owned files modified, one deleted (`src/plates/sizes.mjs`), two added
(`src/model/statements.mjs` and `src/plates/carrier-words.mjs`) and taken by the claims they fall
under, 62 citations shifted, 9 moved, 3 touched, 176 same; nothing refused and nothing uncovered.

## Goals / Non-Goals

**Goals:**

- The work pins v0.32.0 and every citation resolves there.
- The claims the release changed are corrected and the redrawn repository section is described.

**Non-Goals:**

- Changing any component boundary or view the release does not change.
- Re-pinning any other work.

## Decisions

### 1. Shifted and moved citations move mechanically; touched ones are reread

The 62 shifted and 9 moved citations in each language move by the drift worklist's `at` and `to`
values: 71 `@source` lines in the guide and the JSON sources in `history.timeline.json` and
`model.class.json`. The moved ones follow the documents' reorganisation
(`docs/product-contract.md` to `docs/reference/product-contract.md` and its siblings). The three
touched citations are reread at the new pin: `model-fields` still states the top-level fields table
the claim lists, `ops-edition` still states the pages and the index the typeset step names, and the
`v0150` timeline event's changelog range moves to `CHANGELOG.md` 966:1197.

### 2. The guides state the redrawn repository section

The re-pin paragraph after the counts table now lists what 0.32.0 changed: the deleted
`src/plates/sizes.mjs`, the two added files, and the four redrawn pages — the structure page's
directory tree, the opened part's citing relations, the history's serpentine river and the change
page's cards.

### 3. History counts the release up to 0.32.0

The timeline gains event `v0320` and the guide's history paragraph names v0.32.0; `v0320` cites
`CHANGELOG.md` 11:53, the `0.32.0` section.

## Risks / Trade-offs

- A claim touched by the release could stay stale -> every touched citation is reread and the
  `archpub check --repo` at the new pin must report nothing refused.
- The guide's writing checks bound sentence and paragraph length -> the re-pin paragraph is a short
  list of one-line items.

## Context

See [proposal.md](proposal.md). `archpub check --repo <checkout> --against <tag>`, run on 2026-11-30 at 14:55 with the
released Architecture Publisher 0.19.0, lists what the re-pin has to do (the Chinese model's worklist; the English
one's is the same):

| Work                   | Release           | Commits | Files in scope changed          | Citations the same, shifted, touched, gone | Components and relations to reread | Refused, uncovered |
| ---------------------- | ----------------- | ------- | ------------------------------- | ------------------------------------------ | ---------------------------------- | ------------------ |
| Architecture Publisher | v0.23.0 → v0.24.0 | 15      | 3 of 127 modified               | 214, 25, 0, 0                              | 2 and 0                            | 0, 0               |
| Film Kit               | v0.38.0 → v0.40.0 | 244     | 60 modified; 4 deleted; 3 moved | 110, 87, 26, 1                             | 22 and 53                          | 1, 9               |

## Goals / Non-Goals

**Goals:**

- Each work describes its pinned release, with every claim cited at it and every file in scope owned.
- No statement of either work says what its release no longer does.

**Non-Goals:**

- The guides' stated positions and sizes, which Architecture Publisher 0.20.0 and later set themselves: the
  publisher's queue item `page-figures` removes them once Archify's release allows it.
- What the releases changed in their own tests and tooling, which neither work describes.

## Decisions

1. The procedure, the checker and the record of the earlier re-pins (`repin-the-publisher-and-film-kit-works`).
   - Rests on: its decision 1 and those it names; an event's `at` is its tag's own time.
   - Applies to: both works.
2. Each release enters its work's timeline.
   - Rests on: each work's rule takes a release that changed what its system does for its users. Architecture
     Publisher 0.24.0 changes what the LikeC4 importer reads and the icons a model draws; Film Kit 0.39.0 checks the
     source at its pin and 0.40.0 binds reference recordings to the cast.
   - Applies to: the timelines and the history prose that counts them.
3. The Architecture Publisher work states LikeC4 1.61.1 as the source at v0.24.0 has it.
   - Rests on: `package.json` and `supplies/likec4/supply.json` at the tag name 1.61.1, while one sentence of the
     release's changelog entry, written before the move landed in the same release, says the language services stay
     at 1.60.0. The work cites the source; the changelog's sentence is the publisher's to correct.
   - Applies to: the history event of v0.24.0.
4. Film Kit's removed `narration/watched-characters.toml` leaves the word checks' claim; its characters are cited
   where the release moved them, `src/filmkit/languages/zh.toml`, which the film-and-editions part already owns.
   - Rests on: the release deleted the file and moved its list (v0.39.0).
   - Applies to: both Film Kit models and the guide's watch-list citation.

## Risks / Trade-offs

- [The Chinese drifts from the English] → Both languages hold the same citations at the same ranges; the check runs
  on each; a reader other than the writer read what the move added or changed in each work.
- [A repository releases again before the lane lands] → The work step refuses a pin that is not its repository's
  latest release.

## Context

See [proposal.md](proposal.md). `archpub check --repo <checkout> --against <tag>`, run on 2026-12-01 from 19:30 to
19:32 with the released Architecture Publisher 0.19.0, lists what the re-pin has to do (the Chinese model's worklist;
the English one's is the same):

| Work                            | Release           | Commits | Files in scope changed | Citations the same, shifted, touched, gone | Components and relations to reread | Refused, uncovered |
| ------------------------------- | ----------------- | ------- | ---------------------- | ------------------------------------------ | ---------------------------------- | ------------------ |
| AIGW                            | v0.13.0 → v0.14.0 | 39      | 28 of 255 modified     | 114, 62, 4, 0                              | 8 and 14                           | 0, 1               |
| Data Department Work Guidelines | v10.2.0 → v10.3.0 | 6       | 4 of 48 modified       | 99, 19, 1, 0                               | 3 and 8                            | 0, 0               |
| Film Kit                        | v0.40.0 → v0.41.0 | 246     | 49 of 210 modified     | 110, 91, 33, 0                             | 19 and 46                          | 0, 3               |

## Goals / Non-Goals

**Goals:**

- Each work describes its pinned release, with every claim cited at it and every file in scope owned.
- No statement of the three works says what its release no longer does.

**Non-Goals:**

- The guides' stated positions and sizes, which Architecture Publisher 0.20.0 and later set themselves: the
  publisher's queue item `page-figures` removes them once Archify's release allows it.
- What the releases changed in their own tests and tooling, which none of the works describes.
- A release's finer rules that a work has no place for, each named in its writer's report: among them Film Kit's
  caption timing that turns a gap under half a second between two cues into two frames.

## Decisions

1. The procedure, the checker and the record of the earlier re-pins (`repin-the-publisher-and-film-kit-works-to-their-newest-tags`).
   - Rests on: its decision 1 and those it names; an event's `at` is its tag's own time.
   - Applies to: the three works.
2. Each release enters its work's timeline when the work's rule admits it.
   - Rests on: AIGW's rule takes a release that changed what AIGW does for its users: v0.14.0 gives Claude Code and
     Hermes an auxiliary model; v0.13.1 changes only how a file is flushed on macOS and does not enter. The guidelines' rule
     takes a release that changed what members, Agents or maintainers read: v10.3.0 changes how a next grade's
     responsibility is delegated. Film Kit's rule takes a release that changed how a film is made: v0.41.0 holds
     captions to a reading rate.
   - Applies to: the timelines and the history prose that counts them.
3. A relation lists the files of the importing component's package, as the works state; a file new in a package
   joins every relation that package's files already carry.
   - Rests on: the AIGW model's statement that a relation lists "the files of the packages that import the other
     component", and its existing relations, which list whole packages.
     `codex/probe_once.go`, in its package since v0.13.0 and left out by that re-pin, joins the Codex relations too.
   - Applies to: AIGW's relations from the commands, use cases, Hermes, Codex and adapter-seam packages.
4. The Data Department Work Guidelines work counts six topics that cite the charter's risk levels.
   - Rests on: at v10.3.0, six topic documents link the charter's section on risk levels (data, decide, deliver,
     human-agent, evolve and grow); the work counted four, already one short at v10.2.0, when evolve linked it too.
   - Applies to: the overview's charter note, the overview and practice views' summaries, and the evolve and grow
     relations' labels, in both languages.
5. Film Kit draws Take judgment's calls into Captions and Media probe and widens its Soundtrack relation.
   - Rests on: at v0.41.0, `narration/caption_rate.py`, a Take judgment module, calls `captions.timing`, the
     soundtrack's levelling and pause shaping, and `media.decoded_recording`; the model draws a relation for each kind
     of call a part makes, and its limits name no such call as undrawn. Its read of Spoken units' thought spans stays
     undrawn, as the limits name most reads of Spoken units.
   - Applies to: both Film Kit models (89 to 91 relations) and the README's count.

## Risks / Trade-offs

- [The Chinese drifts from the English] → Each work's two languages hold the same citations at the same ranges; the
  check runs on each; a reader other than the writer read what the move added or changed in each work.
- [A repository releases again before the lane lands] → The work step refuses a pin that is not its repository's
  latest release.

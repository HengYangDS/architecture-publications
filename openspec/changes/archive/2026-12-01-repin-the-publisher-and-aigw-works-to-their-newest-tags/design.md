## Context

See [proposal.md](proposal.md). `archpub check --repo <checkout> --against <tag>`, run on 2026-12-02 with the released
Architecture Publisher 0.19.0, lists what the re-pin has to do (the Chinese model's worklist; the English one's is the
same):

| Work                   | Release           | Commits | Files in scope changed        | Citations the same, shifted, touched, gone | Components and relations to reread | Refused, uncovered |
| ---------------------- | ----------------- | ------- | ----------------------------- | ------------------------------------------ | ---------------------------------- | ------------------ |
| Architecture Publisher | v0.24.0 → v0.25.0 | 19      | 27 modified; 1 deleted; 2 new | 159, 56, 24, 1                             | 13 and 10                          | 0, 0               |
| AIGW                   | v0.14.0 → v0.14.1 | 17      | 2 modified; 6 new             | 140, 49, 0, 0                              | 2 and 2                            | 0, 0               |

## Goals / Non-Goals

**Goals:**

- Each work describes its pinned release, with every claim cited at it and every file in scope owned.
- No statement of either work says what its release no longer does.

**Non-Goals:**

- The guides' stated positions and sizes, which Architecture Publisher 0.20.0 and later set themselves: the
  publisher's queue item `page-figures` removes them once Archify's release allows it.
- What the releases changed in their own tests, tooling and development dependencies, which neither work describes.

## Decisions

1. The procedure, the checker and the record of the earlier re-pins (`repin-the-publisher-and-film-kit-works`).
   - Rests on: its decision 1 and those it names; an event's `at` is its tag's own time.
   - Applies to: both works.
2. Each release enters its work's timeline.
   - Rests on: each work's rule takes a release that changed what its system does for its users. Architecture
     Publisher 0.25.0 changes what an author and a reviewer meet on a plate (no stretched card, part notes, a title
     block, trunks), and it carries a breaking change of the manifest; AIGW 0.14.1 checks a Hermes client without
     touching the operator's installation and adds a refusal.
   - Applies to: the timelines and the history prose that counts them.
3. A part note is stated where the notes fit, not on every plate in tiers.
   - Rests on: at v0.25.0 a plate takes notes only where a place fits them and is otherwise drawn without notes, and a
     part without a note has no number (the publisher's compositions reference and its notes module).
   - Applies to: the part notes row, the plate composer's details and the v0.25.0 event, in both languages.
4. The AIGW work keeps the Hermes test-fixture package in scope.
   - Rests on: the scope counts a Go package that is not a `_test.go` file, and the work already counts the platform's
     test-process package the same way.
   - Applies to: the Hermes adapter part's files.

## Risks / Trade-offs

- [The Chinese drifts from the English] → Both languages hold the same citations at the same ranges; the check runs
  on each; a reader other than the writer read what the move added or changed in each work.
- [A repository releases again before the lane lands] → The work step refuses a pin that is not its repository's
  latest release.
- [Two test-support packages count as production files] → The AIGW model's limits put tests outside the scope and its
  README counts 270 production files, while `internal/adapter/hermes/hermestest` and `internal/platform/processtest`,
  which only support tests, fall inside it because neither is a `_test.go` file nor under `testdata/`. This Change
  treats the new package as the work already treats the old one; excluding both, which leaves 268 files, is a change
  of the work's scope of its own.

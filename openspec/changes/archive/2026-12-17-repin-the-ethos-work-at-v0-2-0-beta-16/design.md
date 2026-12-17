## Context

See [proposal.md](proposal.md). `archpub check --repo <checkout> --against 22693c19b9`, run with Architecture
Publisher 0.30.0 on 2026-12-17, lists 147 commits; of the 555 files in scope at v0.2.0-beta.15, 53 are modified
and none moved or deleted, and 5 files are new and taken by the components that claim their paths: `src/ethos/
surface/cli/reference.py` (cli), `src/ethos/adapters/admission/issue_data.py` (ref-admission), `src/ethos/
application/land/continuation.py` (landing), `src/ethos/repository/paradigm/release_age.py` (paradigm) and
`src/ethos/repository/registry/docs/installed.py` (docs-registry). In each language, 177 citations are the same
in 115, shifted in 62 and touched in none; 20 components and 13 relations cite modified or taken files; nothing
is refused and no file is uncovered.

## Goals / Non-Goals

**Goals:** the work describes v0.2.0-beta.16, with every claim cited at it and every file in scope owned.

**Non-Goals:** no component, relation, view or claim sentence changes. The release touched no cited range's
text, and the components' one-line details and the relations' labels still describe their files.

## Decisions

1. Move each shifted citation mechanically from the worklist; reread the 20 components and 13 relations and
   change no sentence.
   - Rests on: the worklists in both languages, which agree, and the 0 touched citations.
   - Considered: rewriting the guide's claims from scratch.
   - Chosen because: every cited range still holds the same text, and the component details and relation labels
     name no behavior that beta.16 changed.
2. Cite the beta.16 section with `changelog-pinned` (CHANGELOG.md 15:179) and name it as the pinned release.
   - Rests on: the previous re-pins, which pointed `changelog-pinned` at the new release's section.
3. Give beta.16 a timeline event in the paradigm lane and count twenty-two 0.2.0 releases in the history
   paragraph.
   - Rests on: the guide's rule that the timeline shows the releases that changed what ETHOS does for governed
     repositories; beta.16 adds the issue-ref push, role homes, `pipeline-proof`, the release-age parameter,
     decision statuses, the protected release environment and refusal fixes.
   - Considered: leaving beta.16 out of the timeline.
   - Chosen because: several of its changes alter what a governed repository's maintainer or a release does.
4. Count 560 owned files in the README, from the five new files.

## Risks / Trade-offs

- [ETHOS releases again before this lane lands] → re-run the worklist against the newest tag before the proof.

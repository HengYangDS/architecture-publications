## Context

See [proposal.md](proposal.md). `archpub check <model.json> --repo <checkout> --against 6163167a`, run with the
released Architecture Publisher 0.30.0 on 2026-12-17, lists 13 commits, 5 of the 134 files in scope modified
(`package.json`, `src/refusal.json`, `src/projection.mjs`, `src/sources/bind.mjs`, `src/pinned/evidence.mjs`), and in
each language 249 citations: 215 the same, 32 shifted and 2 touched (`model-shifted` in `docs/reference/model.md`,
`guide-pinned` in `src/projection.mjs`), with 4 components and 9 relations to reread, nothing refused or uncovered.
Every shifted citation is in `CHANGELOG.md`, 25 lines down under the new 0.30.0 section.

## Goals / Non-Goals

**Goals:**

- The work describes v0.30.0, in both languages, with every claim cited at it and every file in scope owned.

**Non-Goals:**

- A timeline event for the GitHub-only publication: it changes what a maintainer does, not what an author or a
  reviewer meets. Nor one for the GitLab CI that left, which the scope never claimed.

## Decisions

1. Move each shifted citation mechanically to the range the worklist gives, and reread the two touched ones at the
   pin; change the sentences they support only where the source now says otherwise.
   - Rests on: the worklists in both languages, which agree.
   - Considered: rewriting the page steps from scratch.
   - Chosen because: only the range check changed; the steps still agree with their sources.
2. State the new refusal in `step-page-read`, where the guide is read at the pin, and give the re-pin callout the
   title of what `docs/reference/model.md` now says: the build checks only that a cited range lies within its file.
3. Give 0.30.0 a timeline event in the model lane: the refusal is about the guide and its citations, as with 0.29.0.
4. Correct the term table's source paths that the 0.29.0 rename left pointing at `src/edition/`,
   `src/facts/edition.mjs` and `src/model/edition.mjs`, and drop the duplicated phrase in the README.

## Risks / Trade-offs

- [The publisher releases again before this lane lands] → re-run the worklist against the newest tag before the
  proof.

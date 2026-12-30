# Design: Re-pin the DDWG work at v11.3.0

## Context

The work pins v11.2.0 at `983a4a6950b6b5ef3f0464f1bf69e7e96e86d5ce`. The Data Department Work
Guidelines released v11.3.0 on 2026-12-30; `v11.2.0..v11.3.0` is 103 commits. `archpub check
--repo --against fb6e07b7` reports, in both languages: 32 of 51 in-scope files modified, none
deleted; 4 new files uncovered (`docs/reference/README.md`, `docs/reference/old-projects.json`,
`docs/reference/rewrite-map.json`, `docs/reference/rewrite-map.md`); 72 citations shifted, 20
touched, 36 same; nothing refused. Seven decision records and three guides were taken into
scope.

## Goals / Non-Goals

**Goals:**

- The work pins v11.3.0 (`fb6e07b77f747913f0c09b51bfafa8a8e80decb1`) and every citation resolves
  there.
- The claims the release changed are corrected and the new rules and files are described.

**Non-Goals:**

- Changing any component boundary or view the release does not change.
- Re-pinning any other work.

## Decisions

### 1. Shifted citations move mechanically; the touched ones are reread

The 72 shifted citations in each language move by the drift worklist's new range: the `@source`
lines in the guide and the JSON sources in `history.timeline.json`, `topics.tree.json`,
`handoffs.architecture.json` and `readers.architecture.json`. The 20 touched citations are
reread one by one at v11.3.0.

### 2. The four reference files join the Decision records component

`docs/reference/` holds the rewritten history map and the old projects' records that DR-0006
and its amendments describe; the Decision records component already owns `docs/decisions/`, so
its `files` gain `docs/reference/`. The component and relation counts do not change.

### 3. A rule the release moved to another owner is cited at its new owner

DR-0005's Decision now points to `openspec/config.yaml`, so the guide cites the task rules there
through a new source `gov-tasks` (`openspec/config.yaml` 53:61) and keeps `dr5-decision` for the
record's Decision. The task map's practice admission and use claim are cited at their new lines,
and the prove-and-land procedure is cited in `docs/guides/land-and-publish.md`.

### 4. History counts the release up to 11.3.0

The timeline gains event `v1130` and the guide's history paragraph names v11.3.0; `changelog-1130`
cites its section.

## Risks / Trade-offs

- A claim touched by the release could stay stale -> every touched citation is reread and the
  `archpub check --repo` at the new pin must report nothing refused.

# Design: Re-pin the DDWG work at v11.4.0

## Context

The work pins v11.3.0 at `fb6e07b77f747913f0c09b51bfafa8a8e80decb1`. The Data Department Work
Guidelines released v11.4.0 on 2026-12-31; `v11.3.0..v11.4.0` is 25 commits. `archpub check
--repo --against 83dfcf85` reports, in both languages: 22 of 65 in-scope files modified, 8
moved to `docs/governance/`, 35 unchanged; 9 new files under `docs/governance/` uncovered;
22 citations shifted, 18 moved, 52 touched, 38 same; the eight topic claims and six relations
refused until their paths move; three files taken by Department Skill and Decision records.

## Goals / Non-Goals

**Goals:**

- The work pins v11.4.0 (`83dfcf850fe12c2837865de20e1853eaedfe552d`) and every citation
  resolves there.
- The moved topics, the new records and the changed claims are described.

**Non-Goals:**

- Changing any component boundary or view the release does not change.
- Re-pinning any other work.

## Decisions

### 1. The eight topics claim their files under docs/governance

Each topic component's `files` and each topic-to-charter relation's `files` name the new
`docs/governance/<topic>.md` path. `docs/governance/README.md` is the policy home's directory
entry and joins the task map, which owns the route inventory. The three new files fall under
existing claims (`.agents/skills/` and `docs/reference/`).

### 2. Shifted and moved citations move mechanically; touched ones are reread

The 22 shifted citations move by the drift worklist's `at` range. The 18 moved citations change
path to `docs/governance/` and take the worklist's new range. The 52 touched citations are
reread at v11.4.0: the Changelog sections move down 29 lines, the verification specification's
two requirements take their new lines, and the rest keep their range where the text is the same.

### 3. History counts the release up to 11.4.0

The timeline gains event `v1140` and the guide's history paragraph names v11.4.0; `changelog-1140`
cites its section.

## Risks / Trade-offs

- A claim touched by the release could stay stale -> every touched citation is reread and the
  `archpub check --repo` at the new pin must report nothing refused.

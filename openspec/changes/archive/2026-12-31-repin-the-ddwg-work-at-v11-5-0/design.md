# Design: Re-pin the DDWG work at v11.5.0

## Context

The work pins v11.4.0 at `83dfcf850fe12c2837865de20e1853eaedfe552d`. The Data Department Work
Guidelines released v11.5.0 on 2026-12-31; `v11.4.0..v11.5.0` changes seven tracked files
outside `openspec/changes/`: `CHANGELOG.md` (+15 lines at line 15), `VERSION` (11.4.0 to
11.5.0), `docs/guides/land-and-publish.md` (+4/-2), `docs/guides/publish-a-release.md`
(+10/-4), `docs/reference/consumers.md` (+7/-4), `docs/reference/ethos-requests.md` (+6/-6) and
`openspec/config.yaml` (+3). The drift report gives the exact citation worklist.

## Goals / Non-Goals

**Goals:**

- The work pins v11.5.0 (`bd2b9588c3667c83b0e38975032c26a3bbe1730d`) and every citation
  resolves there.
- The changed claims are described.

**Non-Goals:**

- Changing any component boundary or view the release does not change.
- Re-pinning any other work.

## Decisions

### 1. Shifted and moved citations move mechanically; touched ones are reread

The drift worklist's `at` ranges move shifted citations; touched ones are reread at v11.5.0
and keep or move their range according to the new text.

### 2. History counts the release up to 11.5.0

The timeline gains event `v1150` and the guide's history paragraph names v11.5.0; `changelog-1150`
cites its section.

## Risks / Trade-offs

- A claim touched by the release could stay stale -> every touched citation is reread and the
  `archpub check --repo` at the new pin must report nothing refused.

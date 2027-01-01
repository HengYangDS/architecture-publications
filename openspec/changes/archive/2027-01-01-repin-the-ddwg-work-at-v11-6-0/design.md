# Design: Re-pin the DDWG work at v11.6.0

## Context

The work pins v11.5.0 at `bd2b9588c3667c83b0e38975032c26a3bbe1730d`. The Data Department Work
Guidelines released v11.6.0 on 2027-01-01; `v11.5.0..v11.6.0` is 28 commits touching 14
tracked files outside `openspec/changes/`, including `docs/guides/land-and-publish.md`
(restructured into sections), `docs/guides/publish-a-release.md`, `CONTRIBUTING.md`,
`docs/reference/ethos-requests.md`, `docs/reference/consumers.md`, `CHANGELOG.md`, `VERSION`
and `system/gates.toml`. The drift report gives the exact worklist: 35 shifted, 9 touched
(`gov-archive`, `gov-checks`, `contrib-check`, `contrib-spelling`, `contrib-prove`,
`contrib-cut`, `contrib-verify`, `gates-registry`, `version-file`), 92 same, 0 refused,
0 uncovered.

## Goals / Non-Goals

**Goals:**

- The work pins v11.6.0 (`4fadfb5d29f52c24dcce1b722654053936c395f3`) and every citation
  resolves there.
- The changed claims are described.

**Non-Goals:**

- Changing any component boundary or view the release does not change.
- Re-pinning any other work.

## Decisions

### 1. Shifted citations move mechanically; touched ones are reread

The drift worklist's `at` ranges move the 35 shifted citations. The nine touched citations
are reread at v11.6.0: `gov-archive` moves to the Archive the Change section (95:106),
`contrib-prove` to Prove and land (15:30), `contrib-cut` to 27:46, `contrib-verify` to 57:74,
`gov-checks` to 90:109, `contrib-check` to 90:96, `contrib-spelling` to 94:96,
`gates-registry` to 5:13 and `version-file` stays 1:1.

### 2. History counts the release up to 11.6.0

The timeline gains event `v1160` and the guide's history paragraph names v11.6.0;
`changelog-1160` cites its section.

## Risks / Trade-offs

- A claim touched by the release could stay stale -> every touched citation is reread and the
  `archpub check --repo` at the new pin must report nothing refused.

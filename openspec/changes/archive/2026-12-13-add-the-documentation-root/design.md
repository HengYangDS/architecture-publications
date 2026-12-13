## Context

ETHOS's documentation registry (`docs/governance/docs-registry.md` in ETHOS) governs the Markdown under a repository's
documentation root, `docs/` by default. Each page there declares `subject`, `role`, `state` and `relations` in front
matter, and the first-level directories of the root are the seven role homes (DR-0042). Its directory entrypoint rule
keeps a `README.md` only as the index of its directory's children: ETHOS's check reports
`docs_readme_without_children` for a README whose directory has no other child
(`src/ethos/repository/registry/docs/health.py`, `readme_disposition_gaps`, read 2026-12-14).

## Goals / Non-Goals

**Goals:**

- `docs/` exists and holds one document that a reader of this repository needs.

**Non-Goals:**

- A `docs/README.md`: with one page below it, `docs/` has no children to index, and ETHOS would report the README as
  a gap.
- Moving `questions/` or `trials/` under `docs/research/`. Their paths are read by `tests/` and named by dated
  records; a move is its own Change, if the check that brings each role to its home asks for it.
- A spec delta: `skip_specs: true`.

## Decisions

**One explanation page, under `architecture/`.** The page explains how the repository is organized: the works, the
evidence beside them, the checks and the change path. That is the repository's architecture, so it lives in the role
home `architecture` with role `explanation`. Its subject is `architecture-publications:repository-layout`.

**The page routes and states no rule.** What a work holds is owned by `CONTRIBUTING.md`, the list of works and the
commands by `README.md`, the trials' rules by `trials/`. The page names each part in a sentence and links to the
section that owns it, so no rule has a second carrier.

## Risks / Trade-offs

- A later change that adds a top-level directory leaves the page incomplete until it is updated; nothing checks the
  page against the tree. The page is short, and a new directory is a Change whose review reads it.

## Migration Plan

None. Rollback is the revert of this Change's commit.

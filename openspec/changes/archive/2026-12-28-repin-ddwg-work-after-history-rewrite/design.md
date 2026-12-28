# Design: Re-pin the Data Department Work Guidelines work after the history rewrite

## Context

The work pins v11.2.0 at `938985fa903b9c2301e12ee76c384e5d4ce84349`. The rebuilt repository's
commit map pairs that commit with `983a4a6950b6b5ef3f0464f1bf69e7e96e86d5ce`; `git show` in the
rebuilt repository reads the mapped commit as `chore(openspec): archive cut-release-11-2-0-edition`
and tag `v11.2.0` peels to it. The diff between the two commits touches 114 files and only
replaces commit identities written in the documents; line counts are unchanged.

## Goals / Non-Goals

**Goals:**

- Every pin of the `ddwg` work names the mapped commit `983a4a69`.
- The work's citations still resolve at the mapped commit.

**Non-Goals:**

- Changing any citation, component or text of the work.
- Moving any other work's pin.

## Decisions

### 1. Use the map entry of the pin the work holds

The request named the v11.1.0 commit `0d873cf7` → `43bad6e3`, but the work pins v11.2.0 at
`938985fa`; the map sends `938985fa` to `983a4a69`, and tag `v11.2.0` peels to that commit.

## Risks / Trade-offs

- A citation could point at a changed line -> the diff keeps every line count; `archpub check`
  and the repository's source verification read the mapped commit after the edit.

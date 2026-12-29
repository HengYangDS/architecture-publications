# Design: Re-pin the works and custody records after the identity repair

## Context

The identity repair of 2026-12-28 rewrote the accepted history of nine repositories, keeping every
tree. Each old commit pairs with a rewritten commit of the same tree, on the rewritten `dev`:

| Repository                | Old commit   | Rewritten commit | Tree         |
| ------------------------- | ------------ | ---------------- | ------------ |
| architecture-publications | `e30a26d5eb` | `964c9b4443`     | `f1effa9b6b` |
| ethos                     | `e60fec512d` | `5489a20350`     | `5b9493a93b` |
| ethos                     | `4521849e01` | `74caf681a3`     | `b792e67b1f` |
| openai-responses-proxy    | `c075faf62b` | `58930cef36`     | `ad885b9ff3` |

`verifyCustody` reads each git member with `git show <preservationCommit>:<target>`;
`archpub check --repo` resolves every citation at `repository.revision`. With the old oids a fresh
clone cannot read the preservation commit or resolve the pin.

## Goals / Non-Goals

**Goals:**

- Every oid this repository records for the rewritten repositories names the rewritten commit.
- `mise run check`, `archpub check --repo` and the full proof pass.

**Non-Goals:**

- Changing any citation, component or text beyond the hash strings.
- Retagging the source repositories or pushing this repository's tags.

## Decisions

### 1. Replace each old oid with its same-tree successor

For each old commit, the rewritten `dev` holds exactly one commit with the same tree, subject and
time; that commit is the replacement. `aigw-cli` was not rewritten, so its `sourceCommit` stays.

### 2. `sourceCommit` and `preservationCommit` move; `sourceTree` stays

`sourceTree` is a tree object, identical under the rewrite. `sourceCommit` names the source commit
the artwork came from and `preservationCommit` the commit this repository keeps the members at;
both are commits, and both old values are unreachable in a fresh clone.

### 3. Leave the historical lines and the tags

The `[0.3.0]` lines of `CHANGELOG.md` record the release as it stood; the tags of this repository
and of the source repositories still name the old commits and belong to the identity repair owner.
Only current-state fields move.

## Risks / Trade-offs

- A same-tree replacement could be a different commit -> each pair shares subject and time, and
  the same-tree commit on the rewritten `dev` is unique (verified with `git log dev`).
- A source repository tag still peels to the old commit -> the pin names the commit on `dev`; the
  tag replacement is outside this change.

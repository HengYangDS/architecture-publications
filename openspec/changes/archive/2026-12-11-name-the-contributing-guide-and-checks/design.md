## Context

`AGENTS.md` is the first file an agent reads here, and `CONTRIBUTING.md` holds
the repository's own rules: what a work holds, the `archpub check` run against
a checkout, that deliveries stay outside, and the change path through a Work
Lane. The entry file pointed at neither. The constraints that shape the fix:

- `CONTRIBUTING.md` already states these rules once; the entry must point at
  them rather than copy them.
- The local checks exist as `mise` tasks (`check`, `fix`), and `npm test`
  checks the inputs alone.
- The entry file carries no spec: no capability's behaviour changes.

## Goals / Non-Goals

**Goals:**

- An agent entering from `AGENTS.md` finds the guide and the checks without
  asking.

**Non-Goals:**

- Restating `CONTRIBUTING.md` in the entry, or changing what any check runs.
- A spec delta: `skip_specs: true`.

## Decisions

**The entry points; the guide holds.** The entry names `CONTRIBUTING.md` and
the two commands; the rules stay in one file. The alternative — summarising
them in `AGENTS.md` — keeps a second copy that drifts.

**The write contract is stated where it is read.** A passing `ethos lane
prewrite`, the active Change's `tasks.md` as the only checklist, and the
preservation of other agents' work and evidence are named in the entry, as the
repository's other ETHOS-governed siblings name them.

## Risks / Trade-offs

- A stale pointer if `CONTRIBUTING.md` moves → the entry names the file, and a
  move already edits it; the same risk every pointer carries.

## Migration Plan

None. The file changes in place; rollback is the revert of this Change's
commit.

# Design

## Context

See `proposal.md` — Why. Two facts bound the approach:

- `openspec/config.yaml` already carries one rule set per artifact, and OpenSpec hands each set to whoever writes
  that artifact. The proposal is written before any file is touched, so a rule there is read while the change's
  scope is still open.
- The obligation is not observable behaviour: no capability, requirement or test can state "this change recorded
  itself". It is a constraint on how the change is written, which is what the artifact rules exist for.

## Goals / Non-Goals

**Goals**

- A change that alters what the repository does, or how its documents read, declares its `[Unreleased]` bullet in
  its proposal before any file is written.

**Non-Goals**

- Enforcing the rule in `mise run check`; the check reads files, and a bullet's presence is decided while the change
  is written, not after it lands.
- Restating Keep a Changelog's format, which `CHANGELOG.md` already names.

## Decisions

**The rule lives under `proposal`, not `tasks` or `operations.apply`.** The proposal states what the change does
and what it leaves alone; a reader who sees "no bullet, because the change touches no reader-facing text" there can
refuse it before the work starts. A rule under `tasks` would ask the author to write the bullet into a checklist
after the work is already shaped, and `operations.apply.guidance` is advisory for the implementer, who is not the
one deciding scope. One carrier, so the rule is stated once.

**No delta spec.** The change declares `skip_specs`: no requirement, check or capability changes.

## Risks / Trade-offs

- **A proposal declares a bullet that the change then omits** → the rule orders the bullet stated, not produced;
  the reviewer still reads the change's diff against its proposal. That is the same guarantee the other artifact
  rules give, and none of them is executable either.
- **The rule is easy to read past** → it is one bullet in a list of three, in the same shape as its neighbours, and
  the failure it prevents already cost one extra change on 2026-12-15.

## Migration Plan

The change lands as one commit and is proved on the archived head. A rollback removes the rule and returns
`openspec/config.yaml` to the state it was in at `0b811f23`.

## Open Questions

None.

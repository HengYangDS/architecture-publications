# Agent Entry

Use the installed ETHOS product: run `ethos status --root . --json` and follow
its current result. Read the reported `agent_guidance.path` for version-matched
operation guidance. OpenSpec owns accepted Change intent and its task progress;
this file grants no mutation authority.

Before changing tracked files, obtain a passing current `ethos lane prewrite`
decision for the exact root and paths. Keep the active Change's `tasks.md` as
the only implementation and verification checklist.

Read [CONTRIBUTING.md](CONTRIBUTING.md) before changing a work: it holds what a
work holds, how a model is checked against its source, why deliveries stay
outside, and the change path through a Work Lane. The local checks are
`mise run check` and `mise run fix`; `npm test` checks the inputs alone.

Preserve other agents' work, captured evidence and foreign lanes.

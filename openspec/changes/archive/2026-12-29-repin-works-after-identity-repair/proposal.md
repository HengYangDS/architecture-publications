# Proposal: Re-pin the works and custody records after the identity repair

## Why

On 2026-12-28 the identity repair rewrote the accepted history of nine repositories, this one
included, keeping every tree. The `ethos` and `openai-responses-proxy` works still pin commits of
the old history: the `ethos` work pins v0.2.0 at `4521849e0182159ce07f2efb5ac0ec99d2a6111d` and
records its preserved source at `e60fec512d899711d0ec4391f5a257984516b92d`; the
`openai-responses-proxy` work pins v8.0.13 at `c075faf62b050d5e3f1336c0c48eb70871594d76`. The
custody records `publications/ethos/source.json` and `publications/aigw-client/source.json` name
`e30a26d5eb1b70355398b2fa5522785bf75a0eb8` as their preservation commit. Those commits are
reachable only from the old tags and old clones: a fresh clone of the rewritten repository cannot
read the preservation commit, so `verifyCustody` fails, nor resolve a citation at the old pin.

## What Changes

- Move the `ethos` work's pinned revision to `74caf681a35a70ac1c56cacdc9f4b3eb17e15ee6` in both
  models and replace the short pin `4521849` with `74caf68` in `README.md`, `concepts.md` and both
  guides.
- Move `publications/ethos/source.json`'s `sourceCommit` to
  `5489a20350838342d063fcfd20f3b7e7d626dd00` and the short name `e60fec5` in
  `publications/ethos/README.md`; move the `preservationCommit` of `publications/ethos/source.json`
  and `publications/aigw-client/source.json` to `964c9b44432b6f8fc72d23fe0a193aa3319cf2eb`.
- Move the `openai-responses-proxy` work's pinned revision to
  `58930cef367356df023c0d388eaec95200f690fa` in both models and replace the short pin `c075faf`
  with `58930ce` in `README.md`, `concepts.md` and both guides.
- Record the move under `Unreleased` in `CHANGELOG.md`.

**BREAKING**: none. Each replacement commit has the same tree as the commit it replaces; no
citation, line range or other text changes.

Out of scope: the source repositories' tags and this repository's tags, which still name the old
commits and belong to the identity repair owner; the historical `[0.3.0]` lines of `CHANGELOG.md`,
which keep the old short hashes; any other work's pin.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The pin is source provenance; `.openspec.yaml` sets `skip_specs: true`.

## Impact

`publications/ethos/{en,zh}/model.json`, `publications/ethos/source.json`,
`publications/ethos/README.md`, `publications/ethos/concepts.md`,
`publications/ethos/{en,zh}/guide/guide.archify.md`,
`publications/openai-responses-proxy/{en,zh}/model.json`,
`publications/openai-responses-proxy/README.md`, `publications/openai-responses-proxy/concepts.md`,
`publications/openai-responses-proxy/{en,zh}/guide/guide.archify.md`,
`publications/aigw-client/source.json`, `CHANGELOG.md`.

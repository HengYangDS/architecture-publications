## Why

The owner's positive-contract rule (2026-12-19) forbids a reverse-patch test: an assertion that a retired name,
file or behavior is absent. The overview input check in `tools/verification/publication-inputs.mjs` carries one
such branch: when `overview` is a string it fails with a message that names the retired composition file, in
addition to the positive shape check that follows it. The dedicated test asserts that retired message.

## What Changes

- `tools/verification/publication-inputs.mjs` states the overview once as a positive contract: `overview`, when
  present, is a non-null, non-array object; any other value fails with the one message that says the overview is
  not a statement in the model. The string branch that names the retired composition is deleted.
- `tests/publication-inputs.test.mjs` asserts the positive message for every refused shape, a string included,
  and keeps the work-file allowlist and the stated-overview case.
- `openspec/specs/publication-inputs/spec.md` states the requirement and its scenario over the accepted set and
  its refusal, without naming the retired file.
- `CHANGELOG.md` records the change under `Unreleased`.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `publication-inputs`: "A work states its overview in its model" states the refused shapes as the complement of
  the statement-object contract.

## Impact

The production input check, its test, the `publication-inputs` spec and the changelog. No work, model, declaration
or CI file changes.

Queue: maintenance.

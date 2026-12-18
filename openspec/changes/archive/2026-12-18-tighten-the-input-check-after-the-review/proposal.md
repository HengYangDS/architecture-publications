## Why

The review of 16 December 2026 left findings in the input check and its tests. The overview may name a view id
the model does not declare and pass, because the check holds only that each declared view is named. A title of
Latin letters followed directly by Chinese or Korean text is not recognised as opening a question or summary:
`Shop是一个商店。` passes. A README or term table with CRLF line endings or a leading byte-order mark is refused
as wrongly headed. A custody record accepts only 40-hex object ids, while a model's pin accepts 64-hex ids
too, so a repository with SHA-256 object names cannot pass custody. Several tests match a fragment of a
refusal message, so a change that broke the rule they mean to pin could still pass.

## What Changes

- `tools/verification/publication-inputs.mjs`:
  - the overview may name only views the model declares, and the refusal names the undeclared view;
  - `opensWithName` treats Chinese or Korean text directly after a Latin title as a boundary;
  - the README and term-table headings accept CRLF line endings and a leading byte-order mark;
  - custody accepts SHA-256 object ids for `sourceCommit`, `sourceTree` and `preservationCommit`;
  - a custody member's JSON file that does not parse is refused naming the member;
  - a component id declared twice in a model is refused.
- `tests/`: the expectations that matched a fragment of a message are pinned to the view, component or entry
  they name, and the guide scaffolding shared by two tests moves to `tests/fixtures/works.mjs`.
- The `publication-inputs` specification states the three new rules.

The findings on the hosted workflow are left out: `.config/ci/pipeline.cue` declares that hosted CI runs the
portable full proof on Apple-silicon macOS alone, so a Linux leg changes what CI runs and is a product
decision rather than a fix.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `publication-inputs`: the overview names only declared views; a Latin title followed directly by Chinese or
  Korean text opens the text; a README or term table with CRLF line endings or a leading byte-order mark is
  read as headed.

## Impact

`tools/verification/publication-inputs.mjs`, `tests/`, `openspec/specs/publication-inputs/spec.md`,
`CHANGELOG.md`. The works and the described repositories are unchanged.

Queue: maintenance.

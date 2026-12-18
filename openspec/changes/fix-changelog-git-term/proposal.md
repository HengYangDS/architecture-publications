## Why

The prose gate of the repository's proof scans `CHANGELOG.md` with Vale's terms rule, which requires `Git's` in
capitals. The `[Unreleased]` custody bullet added by the archived change `close-the-last-review-findings` writes
`git's`, so the full proof of head `9a159204228d581d5a99ca1eaf9c5b0e724c46b8` blocked on it at
`CHANGELOG.md:14:26`, and the `input-behavior` gate did not run because it depends on `prose`.

## What Changes

- `CHANGELOG.md`: write `Git's` instead of `git's` in the custody bullet of `[Unreleased]`.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None.

## Impact

One word in one bullet of `CHANGELOG.md`; no code, tests or specifications.

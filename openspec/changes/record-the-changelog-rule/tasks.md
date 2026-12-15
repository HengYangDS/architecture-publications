# Tasks

## 1. State the rule

- [x] 1.1 Add to the `proposal` rules in `openspec/config.yaml` one bullet requiring the proposal to state the
      `[Unreleased]` bullet the change adds to `CHANGELOG.md`, or why it leaves that file untouched. Done: the bullet
      stands under `rules.proposal`, wrapped as its neighbours are; `openspec validate record-the-changelog-rule` is
      valid and `mise run check` passes with all 18 tests.

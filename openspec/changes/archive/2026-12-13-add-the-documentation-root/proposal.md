## Why

The owner decided that every repository ETHOS governs has one declared documentation root that exists and holds at
least one document (D-80, 2026-12-07, relayed by the session that keeps ETHOS's documentation base). This repository
has no `docs/` directory. Its documents sit beside what they describe: `README.md`, `CONTRIBUTING.md`, `AGENTS.md`,
`CHANGELOG.md`, each work's README, `questions/README.md` and `trials/README.md`. Nothing says in one place how those
parts fit together.

## What Changes

- `docs/architecture/repository-layout.md`, a page of role `explanation` and state `canonical` under the role home
  `architecture`, says where each kind of file lives and which document owns its rules, and links to each of them.
- `CHANGELOG.md` records the page under Unreleased.

Out of scope: moving `questions/` or `trials/` into the documentation root, any work's model or guide, the input
checks, and every ETHOS or OpenSpec declaration.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. A page that explains the layout changes no repository capability's behavior or contract, so `.openspec.yaml`
sets `skip_specs: true`.

## Impact

`docs/architecture/repository-layout.md` (new) and `CHANGELOG.md`.

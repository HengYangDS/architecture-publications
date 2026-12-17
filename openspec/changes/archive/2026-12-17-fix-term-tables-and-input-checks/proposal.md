## Why

The 16 December 2026 review of the works found two term tables naming files their pins no longer hold.
`publications/aigw-client/concepts.md` cites three paths that moved within `aigw-cli` before v0.18.3, in 30 rows,
and `publications/ddwg/concepts.md` cites the four governance documents that the Data Department Work Guidelines
v11.1.0 deleted when they were folded into Contributing, in 27 rows. Nothing checked the column: `npm test` has no
checkout, and `archpub check --repo` does not read the term table. The same review found gaps in the input check: a
model's title is never checked, a view may be declared twice, a guide figure of a work in one language is never
held to its model's locale, a figure or a question-table entry that is not an object throws a raw `TypeError` or
passes its id by string coercion, and a local path is compared as unresolved text.

## What Changes

- `publications/aigw-client/concepts.md` names the three moved files at v0.18.3: `docs/reference/product-concepts.md`,
  `docs/architecture/terminal-experience.md` and `docs/guides/real-client-acceptance.md`.
- `publications/ddwg/concepts.md` names, for the 26 rows whose source v11.1.0 deleted, the file at the pin that now
  defines or uses the term, chiefly `CONTRIBUTING.md`, `.ethos/release.toml`, `openspec/specs/publication/spec.md`,
  `docs/decisions/dr-0004-official-lifecycle.md`, `docs/communicate.md` and `.config/ci/`; the `outage` row goes,
  because neither the pin nor the work uses the term any more.
- In each term table's Source column a code span is a path of the described repository at the pin; any other
  source (the work's own `model.json` or guide, a symbol, the film contract, a film's file) is written without code
  spans, and the six tables are brought to that form.
- `npm run check:concepts -- publications/<work> --repo <checkout>` checks every such path at the pinned revision,
  beside `archpub check --repo` for a model.
- The input check refuses a model without a title, a view declared twice, a guide figure or question-table entry
  that is not an object, and a non-string question-table id; it holds a guide figure's locale to its model in a
  work of one language too; it resolves both sides of a local path before comparing them; and its assertions name
  what failed.
- Contributing and the README state that a re-pin is complete once the deliveries rebuilt at its pin are accepted
  and published.
- `CHANGELOG.md` drops two `[Unreleased]` bullets that later ones superseded and records this change.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `publication-inputs`: a term table's Source column names only files of its pin, checked against a checkout; a
  model's title and a view's id are checked; a guide figure's locale is checked in every language and a figure is
  an object; a question-table entry is an object with a string id.

## Impact

`publications/*/concepts.md`, `tools/verification/`, `tests/`, `package.json`, `CONTRIBUTING.md`, `README.md`,
`CHANGELOG.md`, `openspec/specs/publication-inputs/spec.md`. The described repositories are unchanged.

Queue: maintenance.

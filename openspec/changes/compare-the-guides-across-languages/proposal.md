## Why

The audit of 2026-12-16 left two findings in the input check. The languages of a work are compared by the names of
their files alone, so a Chinese guide figure that cites another line range, links another pair of states or drops a
lane than its English twin passes. And `tools/verification/publication-inputs.mjs` collects file names into two
lists, `names` in `modelFiles` and `names` in `holdsDraft`, that one never reads and the other only to test for a
member.

## What Changes

- The input check holds each guide figure of every language against the first language's figure of the same name:
  the same structure, and at every place the same value, except the texts a reader reads (`title`, `subtitle`,
  `label`, `sublabel`, `detail`, `items`, `name`, `service`, `tag`) and the figure's locale. It names the figure and
  the first place that differs.
- The data department guide's English timeline drops its empty `layout`, the one difference the comparison finds
  today; the publisher reads no layout from a timeline and the Chinese twin has none.
- The unread list in `modelFiles` goes, and `holdsDraft` tests for its draft as it walks the directory.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `publication-inputs`: the languages of a work state each guide figure alike.

## Impact

Changed: `tools/verification/publication-inputs.mjs`, `tests/publication-languages.test.mjs`,
`publications/ddwg/en/guide/history.timeline.json`, `README.md`, `CHANGELOG.md`. The publisher and the deliveries
do not change.

Out of scope, in its own Change in architecture-publisher: a guide draft's `@source` range past the end of its file,
which the publisher accepts today.

Queue: maintenance.

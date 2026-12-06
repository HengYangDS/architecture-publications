## Why

The owner decided on 2026-12-06 that a plate of the landscape edition states every detail of its parts in notes beside
the figure, and that the descriptions are made shorter so they stand there rather than any being left off. Film Kit's
descriptions are the longest of the works: in Chinese a detail averages 46 characters and a view summary 117, in
English 114 and 329. Measured with the notes module of Architecture Publisher's part-notes lane, which is not yet
released, four of Film Kit's six Chinese views and five of its six English views hold only each part's first detail
even in their widest notes column; every view of the ETHOS work already holds every detail, so its descriptions stay
as they are.

## What Changes

- Film Kit's longer details say the same thing in fewer words: 113 of its 131 Chinese details and 116 of its 131
  English ones. In each, its subject, any condition under which it holds, and the numbers, versions, names and limits
  a reader acts on stay; examples, restatements and lists that a count or another detail carries go. The other
  details, already short, are unchanged.
- Each of its six view summaries is shortened the same way and still names the parts it walks through.
- No detail is added, removed, renamed or reordered. Components, relations, files, views, citations, the guides and
  the README are unchanged.
- `CHANGELOG.md` records the change.

Out of scope: re-pinning Film Kit at a later release, which is a change of its own; the other works' descriptions; the
guides' prose.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The input check and `archpub check --repo` cover the rewritten models as they are.

## Impact

`publications/filmkit/zh/model.json` and `publications/filmkit/en/model.json`, in their details and view summaries
only; `CHANGELOG.md`. A delivery built from the work prints the shorter descriptions wherever it prints a detail or a
summary.

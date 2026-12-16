## Context

See [proposal.md](proposal.md). Read on 2026-12-16 across the six works' 39 guide figures in both languages: every
string under `title`, `subtitle`, `label`, `sublabel`, `detail`, `items`, `name`, `service` and `tag` may be
translated and mostly is; every other string (`id`, `from`, `to`, `path`, `kind`, `lane`, `type`, `at` and the rest)
is equal in both languages in every figure, as are all numbers, among them every `line` and `end_line`. The only
structural difference is an empty `layout` object in the data department's English timeline.

## Goals / Non-Goals

**Goals:**

- A figure whose languages cite, link or arrange anything differently is refused, with the figure and the place.

**Non-Goals:**

- Checking a cited range against its file at the pin: the publisher reads the file and owns that check.
- Comparing the guide drafts (`*.archify.md`) across languages: their prose is translated and their directives are
  read by the publisher.

## Decisions

- **Name what may differ, not what must not.** The translatable keys are the readers' texts; any key not in that set
  must be equal, so a new kind of reference is compared without a change here. A new kind of reader's text would be
  refused until named, which fails loud rather than quiet.
- **One comparison for the overview and the figures.** One walk, `shapeOf`, empties the reader's texts and keeps the
  rest; the overview and the figures differ only in which keys hold the reader's texts, so each passes its own test
  of a key. `firstDifference` then names the first place that differs.
- **Fix the one difference in the data, not in the rule.** The empty `layout` says nothing; dropping it keeps the
  rule exact.

## Risks / Trade-offs

- A future figure type with a reader's text under another key fails the check until the key joins the set → the
  failure names the key's place, so the fix is one word.

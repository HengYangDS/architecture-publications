## Context

See [proposal.md](proposal.md). At Architecture Publisher 0.32.0 `archpub check --repo` reports two
`citation_count_touches` warnings on the English ETHOS model, both present since the model was re-pinned at
ETHOS v0.3.0-beta.3: plate 04 `/plates/04/relations/native-evidence-evidence-store` and plate 07
`/plates/07/relations/work-lane-hooks`. The warning comes from the publisher's line composer: it places the
count in the first clear spot beside the relation's label box, and when every spot is taken it records a
touch. The label box is as wide as its longest wrapped line plus padding. Both labels wrap to a longest line
just over the width at which the count finds room.

## Goals / Non-Goals

**Goals:**

- The English model checks with neither `citation_count_touches` warning, and both plates still show the
  same relation, the same files and the same count.
- Both labels keep their meaning and wrap at a word boundary.

**Non-Goals:**

- Changing the publisher's count placement; clearing the `line_row_untested` warnings, which report line
  patterns no work has tested and are not the model's to fix; changing the Chinese model or the described
  repository.

## Decisions

1. **Narrow the labels, not the view.** Reordering the view's members and the model's relations leaves both
   warnings in place (measured on scratch copies). Shortening the label narrows its box, which frees the
   count's place without changing the architecture the plate shows.
2. **`keeps a receipt` for `keeps receipts`.** It keeps the term `receipt` that the term table binds to 回执,
   and the singular reads as one receipt per capture. It wraps to `keeps a` / `receipt`, whose longest line is
   narrower than `keeps records` (56 px against 52 px at 18 pt), so the count clears.
3. **`enables hooks` for `activates hooks`.** It is the Chinese label's sense (启用钩子), keeps the same
   relation, and wraps at the space instead of mid-word.

## Risks / Trade-offs

- [The singular label reads slightly narrower than the plural] → the relation cites two files and the count
  `2` is printed beside it, so the plate still shows that more than one file is cited.
- [A later label edit moves the count again] → `archpub check` reports it; the same measure applies.

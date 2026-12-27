## Context

See [proposal.md](proposal.md). At v0.31.1 `archpub check --repo` reports, besides the untested line patterns
both models carry, one warning per language: en `plate_notes_unset` on `/views/edition` and zh
`plate_type_reduced` on `/views/overview`. The build's own messages name the author's remedies: shorten the
summary or the parts' details, or split the view; split the view along its tiers. The warnings were measured
with the plates composed against the pinned checkout.

## Goals / Non-Goals

**Goals:**

- Both models check `ok: true` with neither warning, and the work still describes the same architecture in
  both languages with the same views.

**Non-Goals:**

- Splitting a view or changing the page style; changing the described repository; clearing the
  `line_row_untested` warnings, which report patterns no work has tested and are not the model's to fix.

## Decisions

1. **Shorten the English `edition` summary, not the parts' details.** The column at the least size holds the
   summary and each noted part's first detail; shortening the summary alone clears `plate_notes_unset`. The
   summary keeps the plate composer's and the edition's roles and drops the enumeration of pages, which the
   `edition` part's details state.
2. **Write the Chinese command lists with slashes.** Shortening the labels to two or three commands would
   drop commands; writing them with slashes keeps every command and the verb, and the model already writes
   slash lists (`root/id/version`). Splitting the view would give the Chinese model a seventh view and make
   the two languages' views differ.
3. **Keep the views parallel.** Neither model gains or loses a view.

## Risks / Trade-offs

- [The summary loses the list of pages] → the `edition` part's details state the full list, and the guide
  states the house class's pages.

## Context

See [proposal.md](proposal.md). A landscape plate sets one column of notes at the body's right, three to five modules
wide, the view's summary at its top and each part's details run on as one paragraph under the part's name. At the
widest column a line holds about 47 Chinese characters or 113 Latin ones, and the column about 38 lines of notes below
a two- or three-line summary. The measures below were taken on 2026-12-06 with `setBeside` from Architecture Publisher's part-notes lane.

| Work and language | Detail, mean characters | Summary, mean characters | Views whose notes hold every detail at five modules |
| ----------------- | ----------------------- | ------------------------ | --------------------------------------------------- |
| Film Kit, Chinese | 46 before, 26 after     | 117 before, 65 after     | 2 of 6 before, 6 of 6 after                         |
| Film Kit, English | 114 before, 62 after    | 329 before, 157 after    | 1 of 6 before, 6 of 6 after                         |
| ETHOS, Chinese    | 24, unchanged           | 94, unchanged            | 11 of 11                                            |
| ETHOS, English    | 48, unchanged           | 233, unchanged           | 11 of 11                                            |

## Goals / Non-Goals

**Goals:**

- Every Film Kit view's notes hold every detail of its parts in the widest column, in both languages.
- Each shortened statement stays true of the pinned release.

**Non-Goals:**

- Fitting a narrower column. Where the figure cannot give up the room, the plate's own rule decides; the text is not
  cut further for it.
- A rule in this repository on how long a description may be. The publisher measures what a plate holds; a work's
  text answers to that measure when a delivery is built.

## Decisions

1. Each detail that runs long is shortened; none is dropped.
   - Rests on: the owner's words of 2026-12-06, that every description is made shorter rather than only a part's
     first detail being shown.
   - Applies to: every detail that runs long, 113 of 131 in Chinese and 116 of 131 in English; a detail already short
     keeps its words.
2. A shortened statement keeps every condition under which it holds, and may give up a further check, an example or
   an enumeration.
   - Rests on: a statement that loses its condition says more than the release does (for example, the native library's
     digest is pinned only on Apple silicon); one that loses a further check or a list still says only what is true,
     and the part's files cite the whole.
   - Applies to: every detail and summary; the second reader checks it.
3. The two languages say the same thing; where the English budget forced a cut, the Chinese makes the same cut.
   - Rests on: the work is one model in two languages; a reader who compares them should find the same facts.
   - Applies to: the details and summaries of both models; a statement may be finer in one language only where
     the other's text is already true and the column holds it.

## Risks / Trade-offs

- [A shortened detail says less than the release does] → Decision 2; the part's cited files hold the whole, and the
  guides keep their full prose.
- [The publisher's notes column changes before the lane lands] → The measure is retaken with the released notes
  module; the text is shortened only for what the column cannot hold.
- [A later re-pin lengthens a detail again] → A re-pin rereads only the parts its diff touches and keeps the others'
  text; it is held to the same column.

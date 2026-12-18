## Context

See [proposal.md](proposal.md). The review of 16 December 2026 read
`tools/verification/publication-inputs.mjs`, its tests and the hosted workflow. The findings on the workflow are
left out: `.config/ci/pipeline.cue` states that hosted CI runs the portable full proof on Apple-silicon macOS
alone, so adding legs or changing checkout settings changes what CI runs. The other findings were checked
against the code on 2026-12-18; those still open are closed here.

## Goals / Non-Goals

**Goals:** the input check refuses an overview that names a view the model does not declare; a Latin title
followed directly by Chinese or Korean text counts as opening with the name; a README or term table with a
byte-order mark or CRLF line endings passes; custody accepts the same full object ids as the model pin; each
test pins the message it expects and the fixture it breaks; shared guide scaffolding lives in the fixtures.

**Non-Goals:** no work, model or described repository changes; the hosted workflow is untouched; `npm test`
still needs no checkout.

## Decisions

1. `verifyModel` checks both directions: every declared view is named by the overview, and every `view` an
   overview element carries, whatever its type, is a declared view's id. The refusal names the undeclared id.
   - Rests on: the spec's "Every view is reached from its work's overview"; the check currently collects the
     overview's names into a set and tests only `named.has(view.id)`.
2. `opensWithName` treats Chinese or Korean text directly after the title's first word as a boundary, like a
   space or punctuation. The existing rule already exempts a first word that ends in Han text; this adds the
   case of a Latin name written before Han or Hangul text (`Shop是一个商店。`, `Shop은 …`).
   - Rests on: the review's example; the locales the publisher reads include `zh-CN`, `zh-TW` and `ko`.
3. `verifyNaming` strips a leading byte-order mark and splits on CRLF as well as LF before reading the first
   line.
   - Rests on: the headings are the files' first lines; a Windows checkout or an editor's BOM leaves the same
     heading.
4. Custody uses the model pin's `REVISION` pattern for `sourceCommit`, `sourceTree` and
   `preservationCommit`: 40 or 64 lower-case hexadecimal characters. A custody member that ends in `.json` and
   does not parse is refused naming the member.
   - Rests on: a SHA-256 source repository could pass `verifyModel` and never pass `verifyCustody`; one pattern
     keeps the two checks in agreement.
5. `verifyModel` refuses a component id declared twice, so the language comparison keyed by id cannot collapse
   two components into one; the comparison's map is renamed `referenceComponents`.
   - Rests on: the comparison builds a map by `component.id`, where a duplicate id silently kept the last
     component; every work declares each component id once.
6. Loose test expectations are pinned to the exact message: the overview test names `stock`, the question-table
   test matches `has no question`, `names no known lens` and `names the unknown role reviewer`, and the
   language tests match the full details message and the anchored overview path. The fixture that broke two
   rules at once breaks only the missing one; the guide scaffolding shared by two tests moves to
   `tests/fixtures/works.mjs`.
   - Rests on: the review's findings; a test that matches a fragment can pass while the wrong rule fires.

## Risks / Trade-offs

- [A stricter overview check refuses a model that names a view it does not declare] → none of the six works
  does today (checked 2026-12-18); the refusal is the spec's intent.
- [Accepting 64-hex custody ids lets a record mix SHA-1 and SHA-256 ids] → the spec does not require the three
  ids to share a length; a git-storage member still fails `git show` unless its preservation commit is in the
  checkout, while a record of local members passes with any mix of full ids.

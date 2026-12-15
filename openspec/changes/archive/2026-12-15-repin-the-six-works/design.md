## Context

See [proposal.md](proposal.md). `archpub check <model.json> --repo <checkout> --against <release>` compares the
model's pinned revision with the release and reports, for every citation, whether it stayed the same, shifted to
a new range, was touched by a change inside it, moved with its file or went; it also reports the files the work
newly gains and those it newly loses. The same report refuses a build at the release. It is the only instrument
that separates a range that merely slid from one whose text changed, and its reading governs every edit below.

`archpub check --repo` at the new pin alone answers a narrower question: whether each cited file exists there.
It cannot show a shifted range, because a range that still lies inside a longer file resolves without error.

## Goals / Non-Goals

**Goals:**

- All six works describe their repository at its newest release, in English and in Chinese, with every citation
  moved or reread at it.
- Each work's history, README, term table and scope name the new pin.

**Non-Goals:**

- A new figure, view or argument a release would justify. A re-pin moves what the work already claims; a release
  that changes how a system works is described in a Change of its own.
- The retention of November's deliveries and the `build/model-v5` tree, decided separately.
- Publishing. The twelve deliveries are rebuilt after this change lands, and their acceptance stays with the owner.

## Decisions

- Read the worklist once per work and language before editing, and drive every edit from it rather than from a
  diff of the two revisions: the worklist names each citation by its path in the model, so no citation is found
  by guessing which page a change touched.
- Move a shifted citation to the range the worklist gives, without rereading it. Keep the text a citation supports
  unchanged, because the range moved by insertion above it, not by a change to it.
- Read again every citation the worklist marks touched, at the new revision, and correct the claim it supports
  where the bytes no longer say what the page says. This is the only step that needs judgement, and it is the
  step a mechanical move would silently get wrong.
- Where a release moved a file, rewrite the citation's path and keep its range when the move left the content
  identical; where the move also edited the file, read it again as a touched citation. Git reports a pure move
  as a rename with no content change, which is what decides between the two.
- Claim each file a release adds that the work's coverage would otherwise leave without an owner, in the
  component whose directory holds it; stop citing any file the release removed.
- Add each release to its work's history as the timeline's last event, citing its changelog section, and put the
  new revision in the work's README, term table and scope.
- One Change for all six works: the problem is one — a pin that lags its release — and its six instances share
  one procedure. Each work's task still lands and verifies on its own.

## Risks / Trade-offs

- [A touched citation still points at text that no longer says what the page claims] → Every touched citation is
  read at the new revision before the pin moves, and the worklist prints the range to read.
- [A pure move is treated as a touch, and a page is rewritten for nothing] → Git's rename report decides; a move
  whose content changed is read, and one that did not is only repathed.
- [A work is repinned to a release that restructures its subject so far that the work's argument no longer holds]
  → The worklist's refused findings would show it as a build refusal at the release; where that happens the work
  stops at the earlier pin and the reason is recorded in the Change.

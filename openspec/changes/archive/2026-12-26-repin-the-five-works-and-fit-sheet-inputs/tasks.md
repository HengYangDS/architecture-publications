# Tasks

## 1. Fit the sheet's fixed columns

- [x] 1.1 Shorten every kind word wider than 72 pt and every part name wider than 118.5 pt in the ten models of
      the five works and the English model of architecture-publisher, and every relation line wider than its column; bundle or trim each relation schedule past
      sixteen entries. Done when all twelve models pass the fixed-column check with no `plates_text_wider`,
      `plates_relations_wider` or `plates_schedule_over` refusal.
      (Met: all twelve models build with `house: drawing` against architecture-publisher 4011ab0a: ok, no refusal.)
- [x] 1.2 Shorten the same words wherever the guides, READMEs or term tables repeat them. Done when
      `mise run check` passes and every guide's word matches its model's.
      (Met: `mise run check` passes, 26 tests; guide step labels, diagram labels and model-kind term rows match the shortened labels.)

## 2. Re-pin ddwg at v11.2.0

- [x] 2.1 Move the shifted citations, reread the touched ones, own the files new in scope and settle the deleted
      ones in both languages. Done when both models verify whole against v11.2.0 and fit the fixed columns.
      (Met: `archpub check --repo` at 938985fa: both languages OK, 51 of 51 files owned.)

## 3. Re-pin openai-responses-proxy at v8.0.13

- [x] 3.1 Move the shifted citations, reread the touched ones and correct each claim the release made false in
      both languages. Done when both models verify whole against v8.0.13 and fit the fixed columns.
      (Met: `archpub check --repo` at c075faf: both languages OK, 79 of 79 files owned.)

## 4. Re-pin ethos at v0.2.0

- [x] 4.1 Move the shifted citations, reread the touched ones, own the two files new in scope and correct each
      claim the release made false in both languages. Done when both models verify whole against v0.2.0 and fit
      the fixed columns.
      (Met: `archpub check --repo` at 4521849: both languages OK, 574 of 574 files owned.)

## 5. Re-pin aigw-client at v0.20.0

- [x] 5.1 Move the shifted citations, reread the touched ones, own the files new in scope, settle the deleted
      one and correct each claim the release made false in both languages. Done when both models verify whole
      against v0.20.0 and fit the fixed columns.
      (Met: `archpub check --repo` at ff08c95: both languages OK, 285 of 285 files owned.)

## 6. Re-pin filmkit at v0.53.0

- [x] 6.1 Move the shifted citations, reread the touched ones, settle the two gone citations and the deleted
      files, own the files new in scope and correct each claim the releases made false in both languages. Done
      when both models verify whole against v0.53.0 and fit the fixed columns.
      (Met: `archpub check --repo` at df2e7f6d: both languages OK, 247 of 247 files owned; builds with `house: drawing` ok.)

## 7. Record and checks

- [x] 7.1 Each work's README names its new pin and file count; `CHANGELOG.md` `[Unreleased]` records the
      re-pins and the shortened inputs. Done when `mise run check` passes.
      (Met: READMEs and term tables name the new pins and counts; `[Unreleased]` has both bullets; `mise run check` passes.)
- [x] 7.2 One reader other than the writer reads every changed passage in both languages and settles each
      finding. Done when findings are settled and both checks still pass.
      (Met: an independent reviewer read ba3440d..2a849d5; its 16 findings are settled in the next commit; the ten model checks, six term-table source checks and `mise run check` pass.)

## Workflow follow-up

- The full proof runs on the archived head under one host ticket; the head lands, `dev` is published to GitHub,
  and the lane is retired.

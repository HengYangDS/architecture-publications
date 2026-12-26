## Why

A work follows its repository's latest release, and a work's inputs fit the sheet its style draws. Neither holds
today.

Five of the six works pin an older release of the repository they describe: `aigw-client` pins v0.18.3 where
aigw-cli released v0.20.0 on 2026-12-24; `ddwg` pins v11.1.0 where the work guidelines released v11.2.0 on
2026-12-21; `ethos` pins v0.2.0-beta.16 where ETHOS released v0.2.0 on 2026-12-23; `filmkit` pins v0.48.0 where
filmkit released v0.53.0 on 2026-12-26; and `openai-responses-proxy` pins v8.0.11 where it released v8.0.13 on
2026-12-24. `architecture-publisher` already pins its repository's latest tag, v0.30.0.

The drawing style's sheet schedule stands in fixed columns: the number column is 36 pt, the part name 118.5 pt,
the kind 72 pt and the relation 190.5 pt, in two groups of eight rows for parts and two for relations. A word
wider than its column or a schedule of more than sixteen entries is refused (`plates_text_wider`,
`plates_relations_wider`, `plates_schedule_over`); the author shortens the inputs. Checked with Architecture
Publisher's grid lane against the current pins, works are refused on that band: the kind words `client adapter`,
`客户端适配器`, `ETHOS module`, `ETHOS 模块`, `external tool`, `narration step`, `production step`,
`loopback endpoint`, `request grammar`, `command line`, `lifecycle coordinator` and `生命周期协调器`; part names
such as `职级、绩效档位与成长`; relation lines such as `逐个放行 Responses 请求，检查本机客户端`; and the
seventeen and nineteen relations of Film Kit's two languages against sixteen rows.

## What Changes

- Each of the five works pins its described repository's latest release in both languages, with every citation
  the release shifted moved, each touched citation reread, each file newly inside coverage owned, and each
  claim the release made false corrected.
- Kind words, part names and relation lines that exceed their fixed column, and relation schedules past sixteen
  entries, are shortened, bundled or trimmed in both languages so each of the twelve models passes the fixed
  columns.
- Each work's README names its new pin and file count, and `CHANGELOG.md` `[Unreleased]` records the re-pins
  and the shortened inputs.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `archpub check --repo` verifies every citation at the new pin and the fixed columns admit every model.

## Impact

`publications/<work>/` for `aigw-client`, `ddwg`, `ethos`, `filmkit` and `openai-responses-proxy` (models, guides
with their diagram files, READMEs and term tables), `publications/architecture-publisher/en/model.json` and its
term table (shortened labels only) and `CHANGELOG.md`. The described repositories are unchanged.

Queue: maintenance.

## Why

`archpub check --repo` on the Architecture Publisher work at v0.31.1 passes with two author-fixable
warnings. The English `edition` view sets no plate notes (`plate_notes_unset`): the column beside its figure
does not hold its summary and its parts' notes at the least size. The Chinese `overview` view sets the
work's names at 13.3 pt instead of 16 (`plate_type_reduced`): its rows do not stand at the larger step, since
two long relation labels widen the gaps the rows need.

## What Changes

- The English model's `edition` view summary is shortened so the column holds the summary and its parts'
  notes at the least size; the list of pages the edition typesets stays in the `edition` part's details.
- The Chinese model's two long command-list relation labels in the `overview` view write their commands with
  slashes (`运行 compare/accept/verify` and `compare/accept/verify/publish`), so the view stands at 16 pt.
- `CHANGELOG.md` `Unreleased` records the two warnings cleared.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None.

## Impact

`publications/architecture-publisher/en/model.json`, `publications/architecture-publisher/zh/model.json`
and `CHANGELOG.md`. The described repository is unchanged.

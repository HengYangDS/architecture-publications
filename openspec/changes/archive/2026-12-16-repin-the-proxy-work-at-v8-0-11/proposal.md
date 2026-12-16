## Why

A work follows its repository's latest release. The OpenAI Responses Proxy released v8.0.10 and v8.0.11 on
2026-12-16, after the re-pin of the six works took this one at v8.0.9. v8.0.10 refuses a request to a cooling upstream
origin before it reads the body, where the work says the body is read and projected first; v8.0.11 publishes from
GitHub alone and removes `.gitlab-ci.yml`, which the model still excludes by name. So the work describes an order of
refusals its repository no longer has.

## What Changes

- The OpenAI Responses Proxy work pins v8.0.11 in both languages: the 42 citations the two releases shifted are
  moved, and the six they touched are reread.
- The turn's steps put the cooldown refusal before the body is read, as v8.0.10 does, and say that it closes the
  connection.
- The model no longer excludes `.gitlab-ci.yml`, which v8.0.11 removed.
- Its timeline gains 8.0.10, and its history counts the ten releases from 8.0.2 to 8.0.11; its README, term table,
  guide answer line and scope name the new pin.
- `CHANGELOG.md`'s record of the re-pins names v8.0.11.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `archpub check --repo` verifies every citation at the new pin.

## Impact

`publications/openai-responses-proxy/`: the models, the guides with their diagram files, the README and the term
table; `CHANGELOG.md`. The described repository is unchanged.

Queue: maintenance.

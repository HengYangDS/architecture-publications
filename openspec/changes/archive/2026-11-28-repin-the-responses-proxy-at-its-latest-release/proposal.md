## Why

A work follows its repository's latest release. OpenAI Responses Proxy tagged v8.0.1 on 2026-11-29 at 00:14; the
proxy work pins v8.0.0. The other five works already pin their latest.

## What Changes

- The proxy work pins v8.0.1 in both languages, with every shifted citation moved and the five touched ones reread
  and given their range at the new tag.
- What the work says agrees with v8.0.1 where it speaks of what the release changed: the Responses relay, not the
  listener, refuses a web page's request; each upstream is written in one form, so two spellings share its cooldown
  and connections, and spellings 8.0.0 admitted are refused with HTTP 404; a refused non-local request is counted but
  never becomes the last failure; idle upstream connections are bounded; and the listener closes idle connections on
  time, a relation the model now draws.
- Its history takes v8.0.1, and its README and scope name the new pin. `CHANGELOG.md` records the move.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `archpub check --repo` verifies every citation at the new pin, and the input check already requires a README
and term table that name the work's pinned revision.

## Impact

`publications/openai-responses-proxy/`: the models, the guide with its timeline and the README; `CHANGELOG.md`. The
described repository is unchanged.

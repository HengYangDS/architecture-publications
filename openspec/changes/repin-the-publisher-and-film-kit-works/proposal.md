## Why

A work follows its repository's latest release. Architecture Publisher tagged v0.23.0 on 2026-11-29 at 17:43 and Film
Kit tagged v0.37.0, v0.37.1 and v0.38.0 the same day, the last at 15:23; their works pin v0.22.0 and v0.36.0. The other
four works already pin their latest.

## What Changes

- The Architecture Publisher work pins v0.23.0 in both languages, with every shifted citation moved and the touched
  ones reread; the five files new in its scope fall to the parts that own their directories. It says that a summary
  stands in a plate's head only where it fits, and otherwise above the figure or beside a narrower one; that a view
  left in tiers whose figure misses the blank gate beside its summary may set it above; that a lone outside card of
  the first or last column may stand on its side across the figure; that a matrix's rules count as lines for the
  balance gates, though a band crossed only by rules is still blank; and that a plate's title is measured in its
  display face. Its history takes v0.23.0.
- The Film Kit work pins v0.38.0 in both languages, the same way; of the four files new in its scope, the two that no
  part's directory claims fall to the picture rendering and the picture gate. It describes `filmkit preview`, the spacing floors of the picture gate, the refusal
  of a sentence whose voice begins more than 0.15 s late, the tools a build names as missing before it runs any node,
  and when the source check holds the narration, as the plan decides it. Its history takes the three releases.
- The two works' README, term tables and scopes name the new pins. `CHANGELOG.md` records the move.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `archpub check --repo` verifies every citation at the new pin, and the input check already requires a README
and term table that name the work's pinned revision.

## Impact

`publications/architecture-publisher/` and `publications/filmkit/`: the models, the guides with their timelines and
diagrams, the README files and the term tables; `CHANGELOG.md`. The described repositories are unchanged.

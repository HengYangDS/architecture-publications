## Why

A work follows its repository's latest release. Architecture Publisher tagged v0.24.0 on 2026-11-30 at 13:13 and Film
Kit tagged v0.39.0 and v0.40.0 the same day, the last at 14:01; their works pin v0.23.0 and v0.38.0. The other four
works already pin their latest.

## What Changes

- The Architecture Publisher work pins v0.24.0 in both languages, with every shifted citation moved; no file is new
  in its scope. Its overview lists Lucide 1.83.0 among the supplies, and its history takes v0.24.0, whose LikeC4
  importer parses with LikeC4 1.61.1.
- The Film Kit work pins v0.40.0 in both languages, with every shifted citation moved and the touched ones reread; the
  eight files new in its scope fall to the parts that own them, and the watched-characters file the release removed
  leaves its claim. It describes the source checked at its pin, the heteronyms' parts of speech, the reference
  recordings bound to the cast, the font subsets cut from whole fonts, a retained take carried to new fingerprints and
  the check that a release was built in a clean clone of its tag. Its history takes v0.39.0 and v0.40.0.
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

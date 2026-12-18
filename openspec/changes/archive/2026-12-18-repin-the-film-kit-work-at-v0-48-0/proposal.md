## Why

A work follows its repository's latest release. Film Kit released v0.48.0 on 2026-12-17, after the re-pin
took this work at v0.47.1. The release holds a film's skeleton, its chapters and segments, in
`content/film.toml` once, each edition's script referring to them by id; moves each edition's clarity floor,
speaking-rate limit and uncaptioned-picture way into its `[editions.<code>]` table; moves the sound gate's
lines into `[sound]`; keys a concept contract's number words by language; judges a placed file by its inode's
last change in the clean-clone check; holds a run's work against a second run; and removes GitLab as a forge.
So the work no longer describes the newest release.

## What Changes

- The Film Kit work pins v0.48.0 (`cf4af95b522a3aaeb6731a81f28e70c82522ab3f`) in both languages: the 130
  citations the release shifted and the one it moved in each language are moved, and the five diagram JSON
  files follow them.
- Three files moved from `src/filmkit/review/` to `src/filmkit/soundtrack/`: `clarity.py`, `endings.py` and
  `support.py`. The soundtrack component owns them, and the guide's `clarity-doc` source cites the new path.
- One file newly inside the coverage scope, `src/filmkit/script.py`, is taken by film-and-editions, so the
  scope holds 220 files, up from 219.
- Claims whose cited text changed are corrected: the guide's derivation claims and the model's
  `picture-rendering` details describe the per-edition `uncaptioned_picture` declaration instead of the
  withdrawn software-capture rule, and four sources cite the ranges that now hold their text.
- The guide's history paragraph and the timeline name 0.48.0 on 2026-12-17 and gain its event;
  `changelog-0480` cites the 0.48.0 section.
- The README, the term table, the guide's answer line and the model's scope name the new pin and its file
  count; `.gitlab-ci.yml` leaves the exclusion list because the release removed it.
- `CHANGELOG.md`'s record of the re-pins names v0.48.0.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `archpub check --repo` verifies every citation at the new pin.

## Impact

`publications/filmkit/`: the models, the guides with their diagram files, the README and the term table;
`CHANGELOG.md`. The described repository is unchanged.

Queue: maintenance.

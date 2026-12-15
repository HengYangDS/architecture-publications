# Design

## Context

See `proposal.md` — Why. Two facts bound the approach:

- The changelog follows Keep a Changelog: an Unreleased heading sits above the released sections, and each released
  section carries a date. The 0.1.0 section records the first release.
- `VERSION` is the repository's only version source; the release tag comes from `ethos land --release`, which reads
  the committed version and refuses a tag that disagrees with it.

## Goals / Non-Goals

**Goals**

- One released section, dated, holding everything the Unreleased section held.
- An empty Unreleased heading above it, so the next change has its place.

**Non-Goals**

- Cutting a release of any work's model or of the publisher.
- Publishing the deliveries kept under `build/published`; that is not this repository's version.

## Decisions

**Rename the Unreleased heading and insert a fresh one above it, rather than retyping the entries.** The entries are
the record of the changes themselves; moving them mechanically keeps their wording and order, and the diff shows one
heading added and one renamed. Alternative rejected: rewriting the section, which risks altering an entry.

**Keep no empty subsections.** If the Unreleased heading would hold nothing, it holds no `### Added` heading either;
the next change adds its own.

## Risks / Trade-offs

- **The version now names a state the deliveries were built before.** The deliveries were built from `701e903` and
  accepted; this release names that head as 0.2.0, which is a name and not a rebuild. A rebuild would produce the
  same manifests only if nothing else changed, which is why no delivery is rebuilt here.

## Migration Plan

The change lands, is proved, and the release is cut from the accepted head. A rollback is the release's revert: the
tag stays as the record of what was published, and `VERSION` returns to 0.1.0 only through another release.

## Open Questions

None.

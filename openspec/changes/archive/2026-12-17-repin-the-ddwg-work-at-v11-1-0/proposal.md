## Why

A work follows its repository's latest release. The Data Department Work Guidelines released v11.1.0 on 2026-12-17,
after the re-pin took this work at v11.0.0. The release relicenses the repository's source and documents under CC BY
4.0 in place of MIT, moves its locked ETHOS from 0.2.0-beta.14 to 0.2.0-beta.16 through the GitHub pin and its
attestation and installs Mise 2026.12.7 in hosted checks, corrects the two release steps (the tag is signed through
`ethos land --release`, and each Release carries a `History:` line and a title), states the wrapped-text width rule in
Contributing, and links the decision-record form to ETHOS's registry. So the work no longer describes the newest
release.

## What Changes

- The work pins v11.1.0 (`0d873cf7ec6a9da371328d8bf1810e953eb0cc0b`) in both languages: the 28 citations each
  language's worklist shifted move, and the five touched citations are reread at their new ranges.
- `changelog-1100` follows the 11.0.0 section to its new lines, a new `changelog-1110` source cites the 11.1.0
  section, and both guides and timelines name v11.1.0 of 2026-12-17.
- The timeline gains the v11.1.0 event, and the history paragraph counts twenty releases.
- Both models state the pin, the edition 11.1.0, the ETHOS release the lock pins and the CC BY 4.0 licence; the
  release steps in both guides describe the signed tag and the Release notes the release now asks for.
- The README and term table name v11.1.0 and its commit; `CHANGELOG.md`'s record of the re-pins names v11.1.0.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `archpub check --repo` verifies every citation at the new pin.

## Impact

`publications/ddwg/`: the models, the guides with the timeline, the README and the term table; `CHANGELOG.md`.
The described repository is unchanged.

Queue: maintenance.

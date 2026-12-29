# Proposal: Re-pin the ETHOS work at v0.3.0-beta.3

## Why

A work follows its repository's latest release. ETHOS released 0.3.0-beta.1 on 2026-12-24,
0.3.0-beta.2 on 2026-12-27 and 0.3.0-beta.3 on 2026-12-28 while this work pins v0.2.0
(`74caf681a3`). The releases add the history rebuild (`ethos lane repair-signature --rebuild`,
`ethos publish --rebuild`), `ethos lane lease revoke`, `ethos forge target|job show|job retry`,
`consumes_rules` in rule sets, changed-scope gate selection that fails closed, and the `unacquired`
hosted-run verdict; they remove the `ethos hook retire-supply` options and the
`ethos lane repair-signature --replacement` option, and drop four local-state migrations.

## What Changes

- The ETHOS work pins v0.3.0-beta.3 (`0c8543b50693e5e988f743cf3d3253cd78ad42cd`) in both languages:
  every citation the releases shifted is moved, every touched one reread, the claims the releases
  made false corrected, and `src/ethos/application/forge.py` owned.
- The model scope, the guides with their figure and timeline files, the README and the term table
  describe the product as released at v0.3.0-beta.3; the history counts up to 0.3.0-beta.3 and its
  timeline gains the new events.
- `CHANGELOG.md` `Unreleased` records the re-pin.

**BREAKING**: none for this repository. The described product's own breaking changes are described,
not adopted here.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `archpub check --repo` verifies every citation at the new pin.

## Impact

`publications/ethos/`: the models, the guides with their figures and timeline files, the README and
the term table; `CHANGELOG.md`. The described repository is unchanged.

# Read the released model format's fifth version

## Why

Architecture Publisher 0.29.0, its current release, reads model format version 5 and refuses version 4: each of the
twelve models is refused at `/version` with `model_invalid` — "version 4 models are converted by `archpub migrate <model>
--out <file>`; the supported version is 5". The input check does not invoke the publisher, so it passes 18/18 on this
head and cannot see the refusal. No work here can be checked against its source or built into a delivery.

## What Changes

- Migrate each work's model, in both languages, to format version 5 with the publisher's own `archpub migrate`. The
  conversion moves the model's `palette` and the `icon` of each of its kinds into a `style.json` beside the model, and
  names that file from the model.
- State format version 5 in the README, and hold the input check to it: the model rule requires version 5 and a style
  file the model names inside the model's own directory, and the refused cases add version 4.
- Leave every other statement of the models as it is: no claim, citation, pin, title, summary, text or view changes.

## Capabilities

### New Capabilities

None. No capability is introduced.

### Modified Capabilities

None. This meets the existing requirement "Each work is one pinned Architecture Model" of `publication-inputs` — a
model "that the current Architecture Publisher reads" — and changes no requirement's text: that requirement names the
publisher's format and version, not a number, so version 5 is the same obligation at its current value.

## Impact

Twelve `model.json` files and twelve new `style.json` files under `publications/`, the format sentence of `README.md`,
and the input check's version rule, its refused cases and its fixture model. No publisher code, no guide, no
description text and no source repository.

Building the twelve works into deliveries, and the owner's acceptance of one, remain outside this change.

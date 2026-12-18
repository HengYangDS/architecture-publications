## Context

See `proposal.md` - Why. The change corrects one word in `CHANGELOG.md`; no code reads that file. The archived
change `close-the-last-review-findings` stays as the historical record and is not edited.

## Goals / Non-Goals

Goals: make `CHANGELOG.md` pass the repository prose gate without touching any other line.

Non-Goals: any other wording, code, test or specification change.

## Decisions

- The change declares `skip_specs: true` in `.openspec.yaml`, since no capability behavior changes.
- The word changes from `git's` to `Git's` in the `[Unreleased]` custody bullet, the form Vale's terms rule
  requires.

## Risks / Trade-offs

None beyond the prose gate.

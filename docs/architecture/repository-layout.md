---
subject: architecture-publications:repository-layout
role: explanation
state: canonical
relations: {}
---

# How the repository is organized

This repository holds Architecture Models of systems it does not own, and the
evidence of how well those models serve their readers. This page says where
each kind of file lives and which document owns its rules; it states no rule of
its own.

## The works

`publications/` holds one folder for each work. A work's folder holds its
README, one directory for each language with the model and the guide the model
names, a term table when the work has more than one language, and an optional
record of originals preserved from the described repository. What each of those
files must state is in [Contributing](../../CONTRIBUTING.md#what-a-work-holds);
the works themselves are listed in the [README](../../README.md#works).

Architecture Publisher (`archpub`) reads a work's model with a checkout of the
described repository, checks every claim at the commit the model pins, and
builds the work's edition and page. The
[README](../../README.md#building-and-publishing) gives the commands. A delivery
is written under the ignored `build/` directory and never committed; only the
person reviewing it accepts it.

## The evidence beside the works

- `questions/` holds the table of questions a work is checked against and the
  matrices of three works graded against it by hand. Its
  [README](../../questions/README.md) records the grading and what it found.
- `trials/` holds the rules and records of the trials that Architecture
  Publisher's roadmap opens with. Its [README](../../trials/README.md) lists each
  trial with its rules and its dated records.

## The checks

`tests/` holds the input checks that `npm test` runs, and `tools/verification/`
the code they share and the term-table check. The input checks read the inputs
alone and run neither the publisher nor a described product; `archpub check` is
the full validation, and `npm run check:concepts -- publications/<work> --repo <checkout>`
checks a term table's Source column against a checkout.
`.config/` holds the formatters', the CI pipeline's and the toolchain's
configuration, and `.ethos/` the ETHOS profile, whose proof runs the same
tests, and the release declaration.
[Contributing](../../CONTRIBUTING.md#local-checks) gives the local commands.

## Changing the repository

Every change runs through an ETHOS Work Lane and an OpenSpec Change, kept under
`openspec/`; [Contributing](../../CONTRIBUTING.md#change-through-ethos) gives the
steps, and [AGENTS.md](../../AGENTS.md) is where an agent starts.
[CHANGELOG.md](../../CHANGELOG.md) records what each change did.

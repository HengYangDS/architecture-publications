## Context

See [proposal.md](proposal.md). A work's pin is read from the first language's model by
`tools/verification/concepts-sources.mjs`. `tools/verification/publication-inputs.mjs`, which guards the same
model files, defines `REVISION` as `/^([0-9a-f]{40}|[0-9a-f]{64})$/` and Architecture Publisher's model schema
holds the same two lengths. The concepts check kept the 40-hex-only pattern.

## Goals / Non-Goals

**Goals:**

- The concepts check reads the same full commit revisions as the input check.

**Non-Goals:**

- Changing the input check, the model schema or the works, none of which pins a 64-hex revision today.
- Reading abbreviated revisions; both checks demand a full commit.

## Decisions

- **Widen `REVISION` to the input check's pattern.** One expression, the same as the sibling module's; the
  check's later `git cat-file -e <revision>^{commit}` already verifies that the checkout holds the commit.
  - Considered: importing the pattern from `publication-inputs.mjs`, which does not export it and would couple
    the two CLIs' messages. The duplicate pattern is two lines beside each other; the concepts check's test pins
    its pattern.

## Risks / Trade-offs

- A 64-hex pin still needs a SHA-256 checkout to pass; the new test only proves the pin is no longer refused as
  incomplete and that the missing commit is named.

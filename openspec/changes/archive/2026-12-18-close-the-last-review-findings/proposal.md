## Why

The review of 16 December 2026 left three findings open in the input check and its tests, and one risk
unproved. A custody member held in Git that cannot be read from the preservation commit — an unknown commit,
a path the commit does not hold, a timeout or output over the read's buffer — throws the raw `execFileSync`
error instead of a refusal naming the member. A custody member or style file that is a symbolic link inside the
work directory but points outside it passes `verifyCustody` alone, because the check compares paths lexically
and never resolves links. The test that scans a work's Chinese text for words naming kinds of holder passes if
it reads no file at all. A custody record of a SHA-256 repository was passed only with local members; the read
of a git-held member by a 64-hex id had not been exercised.

## What Changes

- `tools/verification/publication-inputs.mjs`:
  - `verifyCustody` reports a git-held member it cannot read from the preservation commit as a refusal naming
    the member, the commit and the reason git gave;
  - `localFile` resolves the work directory and, where the target exists, returns the real path it resolves to,
    refusing a path that leaves the work directory lexically or through a symbolic link and naming the path;
    a custody member named directly and through a link are one file;
  - `verifyModel` names the style file it refuses.
- `tests/publication-custody.test.mjs` holds the custody tests moved from `tests/publication-inputs.test.mjs`,
  which with them would pass the repository's 500-line limit, and adds:
  - a custody member whose preservation commit is unknown is refused naming the member;
  - a custody member that is a symbolic link leading outside the work is refused, and one that is a symbolic
    link to a file inside the work passes;
  - two custody members naming one file directly and through a link are refused as one member listed twice;
  - a style file that is a symbolic link leading outside the work is refused;
  - a custody record of a SHA-256 repository passes with a git-held member as well as a local one.
- In `tests/publication-inputs.test.mjs`, the Chinese-text test counts the files it read and fails when it read
  none.
- The `publication-inputs` specification states that a git-held custody member is read from the preservation
  commit and that local files resolve inside the work directory.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `publication-inputs`: a custody member held in Git is read from the preservation commit, and a custody
  member or style file resolves inside the work directory.

## Impact

`tools/verification/publication-inputs.mjs`, `tests/publication-inputs.test.mjs`,
`tests/publication-custody.test.mjs`, `openspec/specs/publication-inputs/spec.md`, `CHANGELOG.md`. The works
and the described repositories are unchanged.

Queue: maintenance.

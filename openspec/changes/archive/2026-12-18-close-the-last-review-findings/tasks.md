# Tasks

## 1. The input check

- [x] 1.1 In `tools/verification/publication-inputs.mjs`, report a git-held custody member that cannot be read
      from the preservation commit as a refusal naming the member and the commit. Done when the new custody
      case failed before the change and passes after.
      — Done: the unknown-commit case failed with the raw `git show` error before; it now fails with
      `original.json cannot be read from the preservation commit ccc…`.
- [x] 1.2 Make `localFile` async, check the target with `path.relative` against the resolved work directory and,
      where the target exists, check its real path against the directory's real path; name the path in the
      refusal. Done when the symbolic-link cases failed before the change and pass after, and the lexical
      `../outside.json` case still passes.
      — Done: the link-out case was accepted before; `outside-link.json is outside …` is refused now, the
      link-in case passes, and the lexical case is unchanged.
- [x] 1.3 Await `localFile` in `verifyModel` before reading the style file. Done when the symbolic-link style
      case failed before the change and passes after, and the missing-style refusal is unchanged.
      — Done: the linked style file resolved before; `linked-style.json is outside …` is refused now, and the
      missing-style refusal still passes.

## 2. The tests

- [x] 2.1 Move the custody tests to `tests/publication-custody.test.mjs` and add a custody case whose
      preservation commit is unknown, a custody member that is a symbolic link outside the work, one that is a
      symbolic link inside it, a style file that is a symbolic link outside the work, and a SHA-256 repository
      whose custody member is held in Git. Done when `npm test` passes.
      — Done: `npm test` passes (26 tests) and the input test file stays under the 500-line limit; the SHA-256
      git-held test passed before the check changed and proves the read of a 64-hex id in `git show`.
- [x] 2.2 Count the files read in the Chinese-text test and assert the count is above zero. Done when
      `npm test` passes.
      — Done: `npm test` passes; the test reads the works' Chinese files and fails if it reads none.

## 3. Record

- [x] 3.1 Add the `[Unreleased]` bullet in `CHANGELOG.md`. Done when `npm run check` passes.
      — Done: `npm run check` passes.

## 4. Review

- [x] 4.1 Answer the first ocr review of `e92a857`: the git refusal keeps the reason git gave; `localFile`
      returns the real path of an existing target so the caller reads what the check saw, and `verifyCustody`
      resolves the repository root before computing the member's path; the duplicate-target set keys on that
      path. Done when the duplicate-via-link case failed before the change and passes after, and
      `npm run check` passes.
      — Done: the duplicate-via-link case failed with "Missing expected rejection" before; `npm run check`
      passes (26 tests).

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket.

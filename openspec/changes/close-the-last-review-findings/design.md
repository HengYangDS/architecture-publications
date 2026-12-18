## Context

See [proposal.md](proposal.md). The review of 16 December 2026 (ocr scan of `953daa9`) left three findings open
and one retrospective risk from 18 December unproved. The review's earlier items were closed in
`tighten-the-input-check-after-the-review` and `harden-the-hosted-ci-workflow`; the upload-step condition of the
hosted workflow is with the ETHOS session as an upstream model change.

## Goals / Non-Goals

**Goals:** a git-held custody member that cannot be read from the preservation commit is refused naming the
member; a custody member or style file that is a symbolic link leading outside the work is refused; a custody
record of a SHA-256 repository is exercised with a git-held member; the Chinese-text test fails when it reads no
file.

**Non-Goals:** no work, model or described repository changes; the hosted workflow is untouched; `npm test`
still needs no checkout; the check does not require a work to hold no symbolic links at all — a link that
resolves inside the work is allowed.

## Decisions

1. `verifyCustody` wraps the `git show` read in a refusal: any failure of the read — unknown commit, path absent
   from the commit, timeout, output over the 8 MiB buffer — fails with
   `<target> cannot be read from the preservation commit <id>`. The wording says the member cannot be read
   rather than that it is absent, because a timeout or a full buffer does not show absence.
   - Rests on: the review's finding on the raw `execFileSync` error; the git read is the only path for a member
     marked `storage: "git"`.
2. `localFile` becomes async and takes the real path of the work directory as its base. The target is checked
   twice: lexically against the directory's resolved path, and, when the target exists, by the real path it
   resolves to against the real base. A target that does not exist skips the second check, because the caller's
   read (or `git show`) reports it; a git-held member's working copy is usually absent after preservation. The
   function returns the lexical path under the directory as given, so `git show`'s path relative to the
   repository root stays right when the repository root is itself reached through a symbolic link (macOS
   `/tmp`).
   - Rests on: the review's finding on `localFile`; `verifyCustody` is exported and can be called alone, while
     `verifyWork` already refuses links elsewhere. `path.relative` replaces the `startsWith` test so a directory
     given as `/` or relative is judged the same.
3. `verifyModel` awaits `localFile` before reading the style file, so a style file that resolves outside the
   work is refused by the path check rather than reported as a missing style file.
   - Rests on: the same check serves the model's style file; the missing-style message stays as it was.
4. The custody test adds a SHA-256 repository (`git init --object-format=sha256`) whose member is held in Git
   and read with a 64-hex preservation commit; the existing SHA-256 case keeps its local member.
   - Rests on: the retrospective risk of 18 December; git 2.56 on this host reads a 64-hex id in `git show`.
5. The Chinese-text test counts each file it reads and asserts the count is above zero.
   - Rests on: the review's suggestion; the test currently passes with an empty scan.
6. The custody tests move from `tests/publication-inputs.test.mjs` to `tests/publication-custody.test.mjs`.
   - Rests on: the repository's rule of 500 lines and its pre-commit code-size hook, which refused the input
     test file at 541 code lines with the new tests; the test directory already groups by topic
     (`publication-languages`, `publication-overview`, `publication-repository`).

## Risks / Trade-offs

- [Resolving the target's real path refuses a legitimate link that points outside the work] → a work is a
  self-contained directory; a member or style file reached through a link outside it lets a checkout supply
  content the work does not hold, which is what custody is meant to exclude.
- [`git init --object-format=sha256` is experimental and needs Git 2.29 or later] → the repository's hosted
  runners and this host carry a newer Git; the test builds its own repository instead of relying on the
  checkout's format.
- [A git-held member whose working copy is absent is only checked lexically] → `git show` reads from the object
  store, not the working tree, so no link is followed for such a member.

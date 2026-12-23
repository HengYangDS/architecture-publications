## Context

See [proposal.md](proposal.md). GitHub's runner-images README lists `macos-latest` and `macos-26` for the same macOS 26 arm64
image on 2026-12-23. Architecture Publisher uses `macos-latest` and its test names the owner's choice.

## Goals / Non-Goals

**Goals:**

- The macOS leg uses the label the owner chose.

**Non-Goals:**

- Changing the Linux legs, the concurrency rule, the checkout or the supply step of `harden-the-hosted-ci-workflow`.
- Changing the owner's choice.

## Decisions

- **Follow the standing choice.** Deciding role: the owner, 2026-11-25, for every repository ETHOS governs. The alternative,
  keeping `macos-26` because an explicit image moves only by a commit here, was the ground of the earlier Change; it is a
  reason to ask for another choice, not to depart from this one.
- **Correct the unreleased entry.** `macos-26` was never in a release of this repository, so its unreleased entry is
  corrected in place rather than followed by a second one that reverses it.

## Risks / Trade-offs

- [GitHub moves `macos-latest` to another image] → the leg follows without a commit here; a failure shows in hosted CI.
- [A hosted macOS job gets no runner and is cancelled after about 15 minutes with no step run] → seen with both labels.
  Counted on 2026-12-23 over every run attempt since 2026-12-18, without the jobs a workflow condition skips, it happened to
  1 of 13 `macos-26` jobs here and to 15 of 38 `macos-latest` jobs in Architecture Publisher. The two repositories start their jobs at different times and in different numbers, so this does not show that the
  label is the cause. A rerun of the cancelled job is the remedy, as before.

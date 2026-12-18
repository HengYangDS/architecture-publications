## Context

See [proposal.md](proposal.md). `modelFiles()` in `tools/verification/publication-inputs.mjs` checks a model's
`overview` twice: first that it is not a string, with a message saying the publisher retired a named composition;
then that it is empty or a statement object. A string is already refused by the second check. The first is a
reverse patch in the sense of the owner's rule of 2026-12-19: it keeps the old name in live code and tests.

## Goals / Non-Goals

**Goals:**

- One positive contract for `overview`: absent, or a statement object; every other value is refused with the one
  message that states what a statement in the model is.
- The spec states the contract and its refused inputs by their shape, not by the retired file's name.

**Non-Goals:**

- Changing the statement shape, the guide check, the work-file allowlist, or the role-term check.
- Rewriting other tests that assert refusal boundaries or allowlists (they are not reverse patches; see
  `design.md`).

## Decisions

- **Delete the string branch and keep the shape assertion as the only check.** A string, a number, `null` and a
  list all fail the same assertion; the single message carries the contract. The test's invalid-shape list gains
  a string and drops the dedicated retired-message expectation.
  - Chosen because it removes duplicated policy and leaves no live reference to the retired name.
  - Considered: keeping the retired message behind the shape check; refused, because the message and its test
    are the reverse patch itself.
- **Keep the work-file allowlist test and the role-term test unchanged.** The allowlist test probes the positive
  `WORK_FILES` set and the model/style/guide allowlist by feeding inputs outside the accepted set; it is a refusal
  boundary over a closed set. The role-term test enforces a wording rule in Chinese text, a refusal boundary of
  its own. Both stay.

## Risks / Trade-offs

- A caller that matched the retired message text would see the positive message instead; no repository code or
  work matches it.

## Context

See [proposal.md](proposal.md). Each of the six term tables was read against its pin with `git cat-file -e
<revision>:<path>` on 2026-12-18. At that reading every code span in a Source cell was a file or directory of the
described repository at the pin except: a parenthesised symbol in `publications/aigw-client/concepts.md` and
`publications/architecture-publisher/concepts.md`, the work's own `model.json` and guide, the film contract
`concepts.toml` in `publications/ddwg/concepts.md`, and the film files written after `ethos-film` or `ddwg-film` in
`publications/ethos/concepts.md` and `publications/filmkit/concepts.md`. The paths a pin lacked were the three moved
files in `aigw-cli` and the four files `data-department-work-guidelines` commit `5dbcc709c7` deleted.

## Goals / Non-Goals

**Goals:** every term table names files its pin holds; the Source column has one form a check can hold to the pin;
the input check closes the review's gaps with a counter-example test each; a re-pin says when its deliveries follow.

**Non-Goals:** no architecture claim, model or guide text changes; the described repositories are unchanged;
`npm test` still needs no checkout, so the term-table check over a checkout is a separate command.

## Decisions

1. In a term table's Source column a code span is a path of the described repository at the pinned revision, and
   every other source is written without code spans.
   - Rests on: the column's mixed tokens cannot be told apart by a rule a checker could trust; one form makes the
     check exact and the column's promise plain.
2. The added row sources in `publications/ddwg/concepts.md` are, by row: reader → `docs/communicate.md`;
   attribution → `openspec/config.yaml`; `CONTRIBUTING.md`; source → `README.md`; `openspec/config.yaml`;
   signature → `CONTRIBUTING.md`; full host graph → `CONTRIBUTING.md`; `openspec/specs/verification/spec.md`;
   acceptance → `CONTRIBUTING.md`; fast-forward → `.ethos/release.toml`; raw push → `CONTRIBUTING.md`;
   declaration → `.ethos/release.toml`; `CONTRIBUTING.md`; accepted mirror → `.ethos/release.toml`;
   ref → `CONTRIBUTING.md`; Forge → `CONTRIBUTING.md`; edition → `CONTRIBUTING.md`;
   `openspec/specs/publication/spec.md`; version → `CONTRIBUTING.md`; `VERSION`; cut → `CONTRIBUTING.md`;
   release identity → `VERSION`; `docs/charter.md`; publication plane →
   `docs/decisions/dr-0004-official-lifecycle.md`; distribution → `.ethos/release.toml`;
   `docs/decisions/dr-0004-official-lifecycle.md`; tool supply → `CONTRIBUTING.md`; `.config/mise/config.toml`;
   lock → `.config/mise/mise.lock`; `CONTRIBUTING.md`; CI parameters → `.config/ci/verification.toml`;
   `CONTRIBUTING.md`; job → `CONTRIBUTING.md`; `.config/mise/config.toml`; pipeline → `CONTRIBUTING.md`;
   `.config/checks/ci-projection/policy.toml`; consumer → `CONTRIBUTING.md`; prose → `CONTRIBUTING.md`;
   verification parameters → `CONTRIBUTING.md`; `.config/ci/verification.toml`; `.config/ci/runners.toml`.
   - Rests on: each named file exists at `0d873cf7ec`. Six rows state the concept in the pin's own wording instead
     of the row's term: fast-forward at `.ethos/release.toml` (its `accepted_ff` mirror), raw push at
     `CONTRIBUTING.md` (never push around a refusal), release identity at `VERSION` and `docs/charter.md`
     (`VERSION` identifies the edition), publication plane at `docs/decisions/dr-0004-official-lifecycle.md` (its
     release plane), tool supply at `CONTRIBUTING.md` and `.config/mise/config.toml` (its set-up step and locked
     `mise install`), and CI parameters at `.config/ci/verification.toml` and `CONTRIBUTING.md` (its verification
     parameters). The existing `view; plate; guide` row names Architecture Publisher, whose edition uses those terms.
3. The `outage` row is removed: `data-department-work-guidelines` at v11.1.0 has no file that uses the word, and
   the work's English and Chinese files do not use it.
   - Rests on: a search of the pin and of `publications/ddwg/en` and `publications/ddwg/zh`.
4. The term-table check is `tools/verification/concepts-sources.mjs`, run as
   `npm run check:concepts -- publications/<work> --repo <checkout>`. It reads the work's first language model for
   the revision, confirms the checkout holds that commit, and holds every code span of each Source cell to a path
   at the revision. It is not part of `npm test`, which runs without a checkout; `archpub check --repo` does not
   read `concepts.md`.
   - Rests on: the publication-inputs spec's split between the input check and the publisher's check against a
     checkout, and `.github/workflows/ci.yml`, which installs no described repository.
5. The input-check gaps are closed in `tools/verification/publication-inputs.mjs` with one counter-example test
   each, in the existing test files.
   - Rests on: the code and the spec's requirements, which already state the behaviour for a view's title, a
     figure's locale and the question table's ids.
6. `CONTRIBUTING.md` and the README state that a re-pin is complete once its rebuilt deliveries are accepted and
   published.
   - Rests on: the 12-15 and 12-16 re-pin changes left twelve rebuilds unaccepted, so the published editions stayed
     at the old pins while the models moved.

## Risks / Trade-offs

- [A remapped ddwg row names a file that states the concept but is not its best owner] → the check proves the path
  exists at the pin, not that it defines the term; the reviewer reads the 26 rows.
- [The Source-column form change loses code formatting for non-path sources] → the header notes carry the films and
  the contract; the spec states the rule once.

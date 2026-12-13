# Tasks

## 1. The page

- [x] 1.1 Write `docs/architecture/repository-layout.md` with front matter `subject`, `role: explanation`,
      `state: canonical` and `relations`, an H1 and a section for each part of the repository, each linking to the
      document that owns its rules. Done when every relative link and anchor in the page resolves in the lane.
      Met 2026-12-14: its 9 links resolve, the 4 with anchors to an existing heading.
- [x] 1.2 Record the page under Unreleased in `CHANGELOG.md`. Done when the entry stands under `### Added`.
      Met 2026-12-14: it is the first entry under `### Added`.

## 2. Checks

- [x] 2.1 `mise run check` passes in the lane. Done when it exits 0.
      Met 2026-12-14: exit 0 in 10 s, 18 tests, 18 pass.
- [x] 2.2 ETHOS's documentation health report passes on the lane. This repository's proof declares no
      `docs-registry` gate, so the report is called as ETHOS 0.2.0-beta.14 ships it
      (`ethos.repository.registry.docs.health.docs_health_report`). Done when it passes with the page registered and
      refuses a `docs/README.md` that has no other child.
      Met 2026-12-14: pass, one document registered, the page; a copy holding only `docs/README.md` is refused with
      `docs_readme_without_children:docs/README.md`.

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket; the head lands and `dev` is published to both
  Forges. No release.

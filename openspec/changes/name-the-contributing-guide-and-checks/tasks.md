## 1. The entry

- [x] 1.1 `AGENTS.md` names the guide and the checks. Done when it points at
      `CONTRIBUTING.md`, names `mise run check` and `mise run fix`, keeps the
      ETHOS and OpenSpec paragraphs, and states the prewrite and `tasks.md`
      contract. Met 2026-12-11: the entry points at `CONTRIBUTING.md`, names
      both commands and `npm test`, and states the prewrite and checklist rule.

## 2. Checks

- [x] 2.1 `openspec validate name-the-contributing-guide-and-checks --strict`
      passes, and `mise run check` passes in the lane. Met 2026-12-11:
      `openspec validate` valid; `mise run check` 18 of 18 tests pass and the
      formatters' check passes.

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket, and the
  hosted runs on both Forges qualify the head before it lands.

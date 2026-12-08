## 1. The moves

- [x] 1.1 Pin Prettier 3.10.2 in `package.json` and re-resolve `package-lock.json` with
      `npm install --package-lock-only`. Done when the lock diff holds only Prettier's version
      move, its `resolved` URL is on `registry.npmjs.org` and its entry keeps its integrity. The
      lock diff is Prettier's two entries alone, with an `sha512` integrity.
- [x] 1.2 Move Node with `mise upgrade --bump node`. Done when the Mise configuration and its lock
      name Node 26.14.0, the lock stays at version 3 and `mise lock --check` passes. All three
      hold; the lock changes Node's version, specifier, URLs and checksums on its three
      platforms.
- [x] 1.3 Move `[supply] mise_version` to 2026.12.4 and apply exactly the patch that
      `ethos lane project --json` previews. Done when `ethos lane project --check --json` reports
      the projections conforming, the patch changes only the GitHub job's Mise line and
      `.gitlab-ci.yml` is byte-identical. The patch (SHA-256
      `6ea59ed6b83faeb938d3c23655eb5e74dc79db5c51f74f88676853628c8d2356`) changes that line alone.

## 2. Checks at the moved supply

- [x] 2.1 Record the move under Changed in the Changelog's Unreleased section. Done when
      `openspec validate move-supply-to-latest-stable --strict` passes. The two bullets that named
      the earlier Mise, Node and Prettier now name the moved releases; the validation passes.
- [x] 2.2 Run `mise install --locked`, `mise run bootstrap` and `mise run check` in the lane. Done
      when each passes. Each passes: the formatting checks and 18 tests on Node 26.14.0 and
      Prettier 3.10.2.

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket, and the hosted runs on both
  Forges qualify the head before it lands.

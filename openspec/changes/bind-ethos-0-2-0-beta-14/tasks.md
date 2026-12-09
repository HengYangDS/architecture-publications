## 1. The move

- [x] 1.1 Rewrite `[tools."http:ethos"]` in `.config/mise/config.toml` as 0.2.0-beta.14 with the
      release's three platform rows. Done when the table names version `0.2.0-beta.14`, the
      platforms `linux-arm64`, `linux-x64` and `macos-arm64`, and each row carries its archive URL,
      checksum and `bin_path = "ethos/bin"`.
- [x] 1.2 Re-lock with `mise lock`. Done when `.config/mise/mise.lock` names version `0.2.0-beta.14`,
      the same three platforms, URLs and checksums, and `mise lock --check` passes.

## 2. Checks at the moved supply

- [x] 2.1 Record the move under Changed in the Changelog's Unreleased section. Done when
      `openspec validate bind-ethos-0-2-0-beta-14 --strict` passes.
- [x] 2.2 Run `mise install --locked` and `mise run check` in the lane. Done when each passes and
      `mise exec -- ethos --version` reports 0.2.0-beta.14.

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket, and the hosted runs on both
  Forges qualify the head before it lands.

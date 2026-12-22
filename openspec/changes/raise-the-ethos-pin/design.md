## Context

See [proposal.md](proposal.md). ETHOS 0.2.0-beta.18's Screen Surface rule (`ethos/repository/paradigm/screen_output.py`)
reports, for each authored file that is not a test, a `screen-output` gap when it writes standard output or compact
JSON outside the declared modules, and a `structured-logging` gap when it writes standard error outside them. The
JavaScript forms are `console.log` and `process.stdout.write` for standard output, `console.error` and `console.warn`
for standard error, and `console.log` with `JSON.stringify` for compact JSON. The declared set is `[screen] modules`
in `.ethos/profile.toml`; an entry is an exact path or a directory ending in `/`.

## Goals / Non-Goals

**Goals:**

- Pin ETHOS 0.2.0-beta.18 with its lock and provenance.
- Report no `screen-output` or `structured-logging` gap.

**Non-Goals:**

- No change to the verification scripts' behaviour or output.
- No change to the works, the tests or the specifications.

## Decisions

### D1. Raise the pin and regenerate the lock

- `.config/mise/config.toml` sets `"github:HengYangDS/ethos" = "0.2.0-beta.18"`; `mise lock` writes the release's
  three platform entries into `.config/mise/mise.lock` with their checksums and `github-attestations` provenance.

### D2. Declare the one screen module

- `.ethos/profile.toml` gains:
  ```toml
  [screen]
  modules = ["tools/verification/concepts-sources.mjs"]
  ```
- The file is the only authored module in the repository that writes standard output or standard error; its result
  line and its error lines are the script's own CLI output, so it is the declared screen surface rather than a
  rewrite into another module.

### D3. Checks

- `mise run check` passes, `mise lock --dry-run` reports no change, and `ethos status` reports no screen gap.
- Applies to: `.config/mise/config.toml`, `.config/mise/mise.lock`, `.ethos/profile.toml`, `CHANGELOG.md`.

## Risks / Trade-offs

- [A later verification module writes to the screen] → add its exact path to `[screen] modules` in the same change.

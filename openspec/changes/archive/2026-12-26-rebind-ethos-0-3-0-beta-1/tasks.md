## 1. Pin and shared rule

- [x] 1.1 Move
      (2026-12-26: `mise lock` wrote `lockfile_version = 3` over 4 tools and pruned the stale ethos 0.2.0 and node 26.14.0 rows; the lock holds 0.3.0-beta.1 for linux-arm64, linux-x64 and macos-arm64 with checksums `729af4f6…`, `a8ae0f5e…` and `9ac841d7…`, equal to the release's `SHA256SUMS`; `mise lock --check --json` reports no problem; `mise install --locked` completed 4 of 4 tools.) `"github:HengYangDS/ethos"` in `.config/mise/config.toml` from 0.2.0 to
      0.3.0-beta.1 and regenerate `.config/mise/mise.lock` with native `mise lock`; done when the
      lock holds 0.3.0-beta.1 for the three declared platforms with checksums equal to the
      release's `SHA256SUMS` and `mise lock --check --json` reports no problem.
- [x] 1.2 Move
      (2026-12-26: `config.toml` names node 26.15.1; `package.json` and `package-lock.json` name `prettier` 3.10.3; `mise lock --check --json` passes; `mise run check` ran `npm ls` and passed.) the third-party supply (node, prettier) to its latest stable release admitted by
      the 24-hour age; done when `mise lock --check --json` passes, `mise install --locked`
      installs the locked set and `npm ls --all` passes.
- [x] 1.3 Apply
      (2026-12-26: `ethos lane repair-paradigm --apply` reported `pass repaired` and inserted the shared derived-measures rule in `openspec/config.yaml`; readiness under 0.3.0-beta.1 reports no required gap.) `ethos lane repair-paradigm --apply` so `openspec/config.yaml` carries the new
      shared design rule on derived measures and protected outcomes; done when the paradigm
      report has no required gap and `openspec/config.yaml` carries the rule in its design rules.
- [x] 1.4 Rebind
      (2026-12-26: `ethos hook install --root <lane> --runtime <0.3.0-beta.1 runtime> --reason …` selected digest `afc4dcbfc88c333a…`; `ethos --version` reads `ethos 0.3.0-beta.1 (0.3.0b1; c007b0881fd4; OpenSpec 2.3.0)`.) the repository runtime to 0.3.0-beta.1 with `ethos hook install` and record the
      rollback digest; done when `ethos status --json` reports 0.3.0-beta.1 with no required gap.
- [x] 1.5 Record
      (2026-12-26: `[Unreleased]` `Changed` has a bullet naming the ETHOS pin 0.3.0-beta.1, node 26.15.1, `prettier` 3.10.3 and the derived-measures rule; `ethos lane format --check --json` passes.) the move under `Unreleased` in `CHANGELOG.md`; done when
      `ethos lane format --check --json` passes.

## 2. Verification

- [x] 2.1 Check
      (2026-12-26 on commit `4443312`: `mise run check` passed as light work (5.43 s wall, 7.74 s cpu, 26 tests pass); `ethos prove --readiness --execute` passed with no required gap.) the repository on 0.3.0-beta.1; done when `mise run check` passes and
      `ethos prove --readiness --execute` passes.

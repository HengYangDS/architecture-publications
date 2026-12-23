## Why

On 2026-11-25 the owner chose one macOS runner label, `macos-latest`, for every repository ETHOS governs. The Change
`harden-the-hosted-ci-workflow` of 2026-12-18 moved this repository's macOS leg to `macos-26` to pin an explicit image, and
its design does not name that choice. No later decision replaces it, so this repository departs from it.

## What Changes

- `.config/ci/verification.toml`: the macOS leg of `[github] runners` is `macos-latest` in place of `macos-26`. The two Linux
  legs do not change.
- `.github/workflows/ci.yml` is projected again from that declaration.
- `CHANGELOG.md`: the unreleased entry on hosted verification states the legs as they now stand.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None: no specification names a runner; `skip_specs: true`.

## Impact

- The macOS leg runs on whatever image GitHub's `macos-latest` names. On 2026-12-23 that is macOS 26 on arm64, the image
  `macos-26` names, so the platform verified does not change.
- No check, work, published input or local command changes.

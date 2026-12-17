## 1. The correction

- [x] 1.1 Rewrite the two "0.29.0" mentions in the README's "Building and publishing" paragraph as
      0.30.0. Done when `grep -n "0\.29\.0" README.md` prints nothing.
- [x] 1.2 Record the correction under Fixed in the Changelog's Unreleased section. Done when
      `openspec validate name-the-publisher-release-the-works-use --strict` passes.

## Workflow follow-up

- The full ETHOS proof runs on the archived head under one host ticket, and the hosted run on GitHub
  qualifies the head before it lands.

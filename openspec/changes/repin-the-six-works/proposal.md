## Why

Each work follows its repository's latest release, and six of them have released since their pins. The works
still cite aigw-cli v0.17.0, Architecture Publisher v0.25.0, the Data Department Work Guidelines v10.3.0, ETHOS
v0.2.0-beta.13, Film Kit v0.44.1 and the OpenAI Responses Proxy v8.0.3, while those repositories stand at
v0.18.3, v0.29.0, v11.0.0, v0.2.0-beta.15, v0.47.0 and v8.0.9.

## What Changes

- Each of the six works pins its repository's newest tag in both languages: aigw-cli v0.18.3 at
  `1fa1477fa8322e86bd5eb0c38015bfc6895fd275`, Architecture Publisher v0.29.0 at
  `762ba7eb2ae0153d776a5c926463748063facdb2`, the Data Department Work Guidelines v11.0.0 at
  `0ca7994313b7998391b816b918f881bb1c3e3f84`, ETHOS v0.2.0-beta.15 at `9eab17bf236794abd0700c94bdd7dfab31b9f04f`,
  Film Kit v0.47.0 at `68dfddc57f1397e119e5811282d0550b0d88986e`, and the OpenAI Responses Proxy v8.0.9 at
  `3720b7ffe755891756c9cd5d22310b1b36cabc2f`.
- Every citation that moved is moved and reread; every file a release adds that belongs in a work's scope is
  claimed, and every file it removes stops being cited.
- Each work's history runs to its pinned release, and its README, term table and scope name the new pin.
- `CHANGELOG.md` records the six moves under `Unreleased`, in one bullet: `Each work follows its repository's
newest release — aigw-client v0.18.3, Architecture Publisher v0.29.0, the Data Department Work Guidelines
v11.0.0, ETHOS v0.2.0-beta.15, Film Kit v0.47.0 and the OpenAI Responses Proxy v8.0.9 — with every citation
moved or reread.`

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `archpub check --repo` verifies every citation at the new pins, and the input check already requires a
README and term table that name each work's pinned revision.

## Impact

`publications/` for all six works: the models, overviews, guides, READMEs and term tables in English and in
Chinese; `CHANGELOG.md`. The described repositories are unchanged. Out of scope: the retention decisions for
November's deliveries and `build/model-v5`, and any new figure or view a release would justify — this change
moves the pins and what they cite, and adds no argument.

## Breaking Changes

None. A work's pages describe their repository at a newer commit, which is what every re-pin has done.

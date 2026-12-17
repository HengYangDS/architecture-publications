## Context

See [proposal.md](proposal.md). `archpub check --repo <checkout> --against 0d873cf7ec`, run with Architecture
Publisher 0.30.0 on 2026-12-17, lists 54 commits; of the 51 files in scope at v11.0.0, 16 are modified and 4 moved
(one archived Change's files), and none is added or deleted; 198 archive files stay excluded. In each language, 124
citations are the same in 91, shifted in 28 and touched in 5; nothing is refused and no file is uncovered.

## Goals / Non-Goals

**Goals:** the work describes v11.1.0, with every claim cited at it and every license, version and release step
its source now states.

**Non-Goals:** no component, relation or view is added or removed. The 51 owned files stay the same set.

## Decisions

1. Move the 28 shifted citations from the worklist, and reread the five touched ones at v11.1.0:
   `gov-checks` (CONTRIBUTING.md 87:100, the `PEER` paragraph joins the commands), `contrib-cut` (CONTRIBUTING.md
   160:174, the signed tag is made by `ethos land --release`), `contrib-publish` (CONTRIBUTING.md 175:184, the notes
   carry a `History:` line and the Release a title), `mise-supply` (.config/mise/config.toml 3:8, the comment and
   the GitHub pin) and `version-file` (VERSION 1:1, now `11.1.0`).
   - Rests on: the worklists in both languages, which agree, and the upstream v11.1.0 files.
2. Reword the two release steps in both guides: the cut step signs the annotated tag through `ethos land --release`
   and the release step writes notes with a `History:` line and a title.
   - Rests on: CONTRIBUTING.md 160:184 at v11.1.0, which changed those steps.
3. State CC BY 4.0 where the models and the term table said MIT, and leave the models' top-level `license` as MIT,
   which is the licence of the model and its plates.
   - Rests on: upstream LICENSE is Attribution 4.0 International, README.md links `[CC BY 4.0 License](LICENSE)`,
     and `.ethos/release.toml` declares `license = "CC-BY-4.0"`.
4. State ETHOS 0.2.0-beta.16 and edition 11.1.0 in both models, and add a `v1110` timeline event in the repository
   lane, counting twenty releases.
   - Rests on: the release's CHANGELOG.md section at lines 15:104 and the guide's rule for which releases the
     timeline shows; the licence change, the toolchain move, the release-step corrections and the width rule alter
     what a reader or maintainer does.

## Risks / Trade-offs

- [The upstream repository releases again before this lane lands] → re-run the worklist against the newest tag
  before the proof.

## Why

A review of the re-pin of the six works found that the Chinese model of the Data Department Work Guidelines
states two versions its pin does not: edition 10.3.0, where the guidelines are at 11.0.0, and ETHOS
0.2.0-beta.12, where they pin 0.2.0-beta.14. Seven of its components state a fact twice, once under a Chinese
key the re-pin left behind and once under the English key it wrote, and the input check compares two languages'
files and overviews but not their details. Film Kit released v0.47.1 after the re-pin took v0.47.0, and an audit of
the repository's own documents found four of them describing files or rules that do not exist.

## What Changes

- The Chinese model of the Data Department Work Guidelines states each of its components' details once, under
  Chinese keys, with what the guidelines state at the pinned v11.0.0; both languages stop naming versions of
  Semantic Versioning and Keep a Changelog that the pinned changelog does not name.
- The input check fails a work whose languages state a different number of details for one component, or a
  different version number in them, and names the component.
- Film Kit is re-pinned at v0.47.1, `08525c930dc19f65ed8f99baf6ec68c2a61368d5`, in both languages, with every
  shifted citation moved, the touched one reread, and v0.47.1 added to its history.
- The question table's note, the questions README and the three second-pass matrices name the files and entries
  that exist; `CONTRIBUTING.md` names the command that archives a Change; `trials/README.md` says which records
  were corrected after their run.
- `CHANGELOG.md` names Film Kit v0.47.1 in the `Changed` bullet that lists each work's release, in place of
  v0.47.0, and adds one bullet under `Fixed`: `The Chinese model of the Data Department Work Guidelines states the edition and ETHOS
version its pin states, and the input check refuses two languages that state a component's details differently;
the question table, its matrices, the contributing guide and the trials' index describe the files and rules that
exist.`

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `publication-inputs`: a work's languages state each component's details alike.

## Impact

`publications/ddwg/zh/model.json`; Film Kit's work in both languages, its README and term table;
`tools/verification/publication-inputs.mjs` and its test; `questions/`, `CONTRIBUTING.md`,
`trials/README.md` and `CHANGELOG.md`. Out of scope: re-pinning the Data Department Work Guidelines after the
history rewrite its DR-0006 and DR-0008 record, which replaces the commit the work pins; the deliveries, which are
rebuilt after this change lands and accepted by the owner; and the trial records themselves, which stay as
committed.

## Breaking Changes

None. A work whose languages already state the same details passes as before.

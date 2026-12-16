## 1. The input check

- [x] 1.1 Fail a work whose languages state a component's details in a different number, or with different
      version numbers, naming the component; add the cases to the test of a work's languages. Done when the test
      fails on a seeded difference of each kind and passes on the same details in other words.

## 2. The Data Department Work Guidelines

- [x] 2.1 State each detail of the Chinese model once, under a Chinese key, with what the guidelines state at
      `0ca7994`; drop the stale `10.3.0` and `0.2.0-beta.12`, and the format versions the pinned changelog does
      not name, in both languages. Done when the input check passes the work
      and `archpub check --repo` at `0ca7994` reports nothing refused.

## 3. Film Kit

- [x] 3.1 Re-pin Film Kit at v0.47.1 in both languages from its drift report: move the 92 shifted citations,
      reread `readme-install`, add v0.47.1 to the history, and name the pin in the scope, answer line, README and
      term table. Done when `archpub check --repo` at `08525c9` reports nothing refused in either language.

## 4. The repository's documents

- [x] 4.1 State in the question table's note and the questions README which entries still join two clauses.
      Done when neither says each entry asks one thing.
- [x] 4.2 Point the three second-pass matrices at `question-table.json` and the DDWG matrix at
      `first-pass/ddwg.md`. Done when every path they name exists.
- [x] 4.3 Name `ethos lane archive-change` in the archive step of `CONTRIBUTING.md`.
- [x] 4.4 Say in `trials/README.md` which records were corrected after their run.

## 5. Record

- [x] 5.1 Record the change in `CHANGELOG.md` as [proposal.md](proposal.md) states; verify
      `npm run check` passes and the four affected models build their pages with Architecture Publisher 0.29.0.

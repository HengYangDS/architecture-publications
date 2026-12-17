# Contributing

This repository holds Architecture Models of systems it does not own. A contribution adds a work,
corrects a model or its README, or changes the input checks that guard them. The described
repositories gain nothing: no file, dependency or check of theirs changes.

## What a work holds

Each work is a folder under `publications/` with exactly:

- `README.md`, which states what the model shows, the commit it pins, what it leaves out, and how to
  check and build it.
- One directory for each language the work is written in, named by the language alone: `en/`,
  `zh/`. Each holds the same files at the same paths: `model.json`, an Architecture Model in
  Architecture Publisher's format that names its `locale`, pins the described repository to a full
  commit, claims the files that support each component and relation, and titles and summarises every
  view, and states the work's overview; and the guide that model names.
- `concepts.md`, when the work is written in more than one language: the table that fixes each
  term's rendering across them, beside the file that defines it. In its Source column a code span
  is a path of the described repository at the pin; any other source is written without code
  spans.
- An optional `source.json`, which records originals preserved from the described repository by
  their digests.

A model describes what the pinned source implements, not what its project plans. When the described
repository moves, a new pin is a change to the work, made and checked like any other.

## Check a model against its source

`npm test` checks the inputs alone: each work's files and languages, the model format, the full
revision, the view titles and summaries, the digests of preserved originals and unique model ids. Before proposing a model
change, also check it with a checkout of the described repository:

```sh
archpub check publications/<work>/<language>/model.json --repo <checkout>
```

`check` verifies every cited source at the pinned revision without changing the checkout. The term
table's sources are checked the same way:

```sh
npm run check:concepts -- publications/<work> --repo <checkout>
```

Every code span in a Source cell must be a file or directory the pinned revision holds; the check
reads the code spans alone.

## Deliveries stay outside

`archpub build` writes a delivery under the ignored `build/` directory, and deliveries are never
committed here. Only the person reviewing a delivery accepts it with `archpub accept`, and only an
accepted delivery is published with `archpub publish`. An agent prepares builds; it does not accept
them. A re-pin is complete once the deliveries rebuilt at its pin are accepted and published; until
then the published editions stand at the old pin.

## Local checks

`mise install --locked` installs the locked Node and ETHOS, and `mise run bootstrap` the locked npm
packages. `mise run check` runs the formatters' checks and the input tests, and `mise run fix`
applies the formatters: Prettier for Markdown, YAML, JSON and
JavaScript, and Taplo for TOML, configured under `.config/checks/`.

## Change through ETHOS

Every change follows an ETHOS Work Lane and an OpenSpec Change:

1. `ethos status --root . --json`, then start a lane and create the Change with the official
   OpenSpec CLI.
2. Obtain `ethos lane prewrite` admission for the exact paths before editing.
3. Commit the change; the Change's `tasks.md` is its only progress record.
4. Archive the Change with `ethos lane archive-change`, which archives and commits it in one step, run
   `ethos prove --full --execute --json` on the archived head, then `ethos land` and close out.
5. `ethos publish` sends the accepted head to GitHub, whose CI runs the same proof.

Write new prose in English, and keep each document within 500 lines that are not blank.

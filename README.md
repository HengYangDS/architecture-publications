# Architecture Publications

Architecture models of selected systems, authored and published outside the
systems they describe. Each work under `publications/` is one Architecture
Model that Architecture Publisher (`archpub`) draws as a print edition and an
interactive page. The described repositories gain no files, dependencies or
diagram checks.

## Works

- [ETHOS](publications/ethos/README.md): how ETHOS turns official intent and
  fresh facts into proven repository change, and what it holds every
  repository to.
- [AIGW Client Projection](publications/aigw-client/README.md): how one
  reviewed configuration becomes guarded native projections in every client.
- [Architecture Publisher](publications/architecture-publisher/README.md): how
  Architecture Publisher turns an architecture model into a print edition and a
  page.
- [Data Department Work Guidelines](publications/ddwg/README.md): how the
  guidelines lead a reader to the rule that owns a task, and how a change to them
  is proposed, checked and released.
- [Film Kit](publications/filmkit/README.md): how Film Kit rebuilds a film's two
  editions from its tracked sources, and what holds each step to its inputs.
- [OpenAI Responses Proxy](publications/openai-responses-proxy/README.md): how
  the proxy makes a Codex Responses turn portable across third-party providers,
  and how it installs and keeps its own listener running.

Each work holds each of its languages in a directory of its own, `en/` and
`zh/`, with the same files: the model in that language, with the work's id and
revision and its overview, and the guide it names. Beside them, `concepts.md` fixes
each term's rendering across the languages, beside the file that defines the
term. Built with `archpub build`, each language's model gives the work's
edition and page in that language.

A model pins the described repository to a full commit. Each component claims
the directories and files it owns, and each relation names the files that
support it; the publisher reads them at that commit and records each file's
SHA-256 in the delivery's manifest. A model's `editors` name the people who
edited it; a model or a delivery built from it is not an endorsement by the
described project.

## Building and publishing

Run the publisher with a checkout of the described repository. `check` resolves
every claim and cited file at the pinned revision without changing the
checkout; `build` writes a new delivery under the ignored `build/` directory.
Every model states its overview and leaves its files' addresses to its repository's. The models are in format
version 5, and each puts its palette and its kinds' icons in a `style.json` beside it. The guides state no position,
size or repository, which the publisher sets; each guide asks Archify for no footer panel, which Architecture
Publisher 0.27.0 is the first to accept. The works are built with 0.30.0, the release that reads this format; where
another release is installed, Mise runs 0.30.0 by name: `mise exec
github:HengYangDS/architecture-publisher@0.30.0 -- archpub …`. The print edition needs Typst 0.15.1 on the path. The publisher draws the overview a model states on one page of its edition, after the contents. A work whose model names a guide gets
that guide as its page, with every line range it cites checked at the pinned
revision.

```sh
archpub check publications/ethos/en/model.json --repo ../ethos
archpub build publications/ethos/en/model.json --repo ../ethos --out build/ethos/en
archpub accept build/ethos --reviewer "<name>"
archpub publish build/ethos --to <root>
```

Only the person reviewing the delivery accepts it, and only an accepted
delivery is published. Deliveries are not committed here. A re-pin is complete
once the deliveries rebuilt at its pin are accepted and published.

## Input checks

`npm test` checks that each work holds only its README, an optional
`source.json`, its term table when it is written in more than one language,
and one directory for each language, named by the language of its model's
locale. Every language directory holds its model, which states the overview, and the guide the model names, the same files as every other, and a model of the
work's id and revision. It checks that each model is in the publisher's format
with a full revision, claims at least one file and titles and summarises every
view, that the languages of a work state one overview in the same shape and each guide figure alike, apart from
the texts a reader reads, and that no two works share a model id. It does not run the publisher or a described
product; `archpub check --repo` is the full validation.

In a term table's Source column a code span is a path of the described repository at the pin, and
every other source is written without code spans. `npm run check:concepts -- publications/<work> --repo <checkout>`
checks the code spans against a checkout: each must be a path the pinned revision holds.

A `source.json` records originals preserved from a described repository: its
source revision and tree, the preservation commit and each member's digest.
Members with `storage: "git"` are read from that commit, so originals of a
retired input format stay verifiable without being current files.

`ethos prove --full --execute --json` runs the same tests through the native
ETHOS coverage and static-analysis providers, plus `npm run format:check`.

## Formatting

Run `npm run format:check` to check formatting and `npm run format:fix` to fix
it. Prettier formats the Markdown, YAML, JSON and JavaScript files and Taplo
the TOML files, both locked by npm, with their configuration under
`.config/checks/`.

## License

The models, guides and tools are under the [MIT License](LICENSE).

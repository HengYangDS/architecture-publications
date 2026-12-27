# Architecture Publisher

[`en/model.json`](en/model.json) is an Architecture Model of how Architecture
Publisher turns an architecture model into the plates and a page. It pins
`architecture-publisher` at v0.31.1
(`b93a53e75a59f11a5395a48f1ba571b1abe0bcc5`), and its components own all 166
files of its coverage scope: the publisher's source under `src/`, its
`package.json` and the manifests of its six vendored supplies. Thirty-three
components, fifty-five relations and six views show one build from the author
to a published delivery, the files bound at the pinned revision, where a model
comes from, the grid layout, the plates and the page.

The model's `overview` states the work's overview page, and the publisher draws
it: the four owners of a build, the path one build takes between them to two
media, and what each step refuses.

[`en/guide/guide.archify.md`](en/guide/guide.archify.md) is the work's guide, an
Archify explainer that Architecture Publisher delivers as its page. It follows
one build: what a model holds, how each file finds its owner at the pinned
revision, which views are drawn and how one is laid out, how a view becomes a
plate and the plates a PDF, how a plate draws its parts as cards with the
strips of their files, how the page and the overview are made and checked,
what the manifest binds and how a delivery is accepted and published. It shows
the releases that brought the publisher here and ends with what moving the pin
changes. Each claim about the product cites a line range at v0.31.1, and the
diagrams the draft names sit beside it. The re-pin counts were measured on
2026-12-27, when this work moved from v0.30.0 to v0.31.1. The 0.31.0 release
modified 73 of the 134 files in scope, deleted 6 and added 38, and the move
gave the new `src/typeface.mjs` to the typefaces claim; it draws every page
style's figures on one grid, moves a card's details into the note beside the
figure, lays a delivery out by kind, records manifest version 11, adds the
page's spine and the reading, structure, opened part, history and change
pages, and retires the `signature` page style and the rules that chose a
composition. 0.31.1 fixed the preview labels' reading floor. No claim and no
relation file was refused, and no file fell under no claim after the re-pin.
The move to v0.29.0 The move to v0.29.0
moved `src/edition/` to `src/plates/`, `src/model/edition.mjs` to
`src/model/palette.mjs` and `src/facts/edition.mjs` to `src/facts/plates.mjs`,
and added `src/digest.mjs` outside every claimed directory, so the check first
refused the `src/edition/` claim and seven relation files and left eight files
uncovered; the model was corrected before that pin moved. The model's look moved
into `style.json` beside it: what the work says of a model's palette, page style
and icons, of the four age bands, of the strip lengths and of the manifest's
version 10 was rewritten, and the plates document took the print edition's place
in every label and relation. Of the moves before it, the move to v0.10.1
changed no claim, the move to v0.10.2 changed only what a reading too tall for
the body does, the move to v0.11.0 only where a plate sets its summary, and the
move to v0.12.0 only the command list and line ranges. The move to v0.13.1
rewrote what the work says of how a plate draws its parts, what the manifest
records and what acceptance writes; it gave `src/style.mjs` to the delivery
builder and drew one new relation, from acceptance to the print edition, which
sets the colophon page. The move to v0.14.0 added how a plate sets a part's
details and its key and how the engine measures the house faces; the two files
the release added fall to the plate composer, and its relation to the typefaces
cites one of them, `src/poster/spread.mjs`. The move to v0.15.0 replaced
`overview.typ`, the overview its author composed, with the statement in the
model, and rewrote what the work says of how a plate draws a part, what the
manifest holds and what a delivery carries. It gave `src/manifest.mjs` and
`src/projection.mjs` to the delivery builder and added two components, each
with one relation from the delivery builder: the measured facts, which own
`src/facts/`, and the data and reader file, which own `src/pinned/`. Eight
relations cite other modules than before, three of them
`src/poster/part.mjs`. The move to v0.16.0 added claims about each plate's
figure files, the edition's index, the images' default width and the single
Archify run that validates and writes a build's page. It added no
component and no relation; the delivery builder's relation to the print edition
also cites `src/manifest.mjs`, which now takes the edition's file names. The
move to v0.21.0, five releases later, gave the eight files those releases added
outside a claimed directory to the parts whose subject they implement: the
refusal table to `archpub`, the table and the module of a delivery's names to
the delivery builder, the house tokens' module and the shared names table to
the house class and overview, the languages to Words, the categories to Kinds and icons and
the reader file's words to the data and reader file. Of the modules new in
`src/map/`, it gave the four that lay out a guide's diagrams to the guide, whose
relation to the explainer page now cites three of them, and the two that write
the guide into the reader file to the data and reader file. It rewrote what the
work says of the bundled Archify, the manifest's version, a plate's head, the
edition's index, the overview's closer spacing and the views it does not reach,
and added no component and no relation. The move to v0.22.0 found fourteen of
the fifteen files that release added under directories its parts claim, and gave
the child environment's variables, `src/environment.json`, to File binding
beside `src/environment.mjs`, which reads them. It added what the work says of
the compositions a plate may take, the tiers figure's fill and the data's
format, and added no component and no relation. The move to v0.23.0 gave the
five files that release added to the parts whose directories claim them: three
under `src/poster/compose/` to the plate composer and two under `src/edition/`
to the print edition. It rewrote what the work says of where a plate sets its
view's summary, the tiers figure's fill and a matrix's balance, and added no
component and no relation. The move to v0.24.0 found no new file in the scope,
where that release changed three: the package manifest and the supply manifests
of the icons and the LikeC4 parser. It changed the Lucide version the overview
lists, and added no component and no relation. The move to v0.25.0 gave the two
files that release added under `src/poster/compose/` to the plate composer; the
grid layout lost `src/layout/fill.mjs`, which the release deleted. It rewrote
what the work says of how the tiers figure fills its box, whose band, side card
and spread rows that release withdrew, and of when a plate's cards set their
details, added what it says of trunks, part notes and a plate's title block, and
added no component and no relation.

Each component claims the directories and files its path rules name, and each
file goes to its most specific claim, so every file in the scope has one owner;
the roles and outside systems claim none. A relation is kept only when an
import or a process call in the source backs it, and cites the modules that
make it; the shared refusal type, the child environment, and the delivery's names
and house tokens that many modules read (`src/names.mjs`, `src/house.mjs`) are
not drawn. The
scope leaves out the vendored programs, fonts and artwork the supply manifests
list, and the repository's tests, tools, documentation, OpenSpec changes and
CI. Until `009e84c` the model lived in Architecture Publisher's own repository,
under `editions/self/`. Architecture Publisher does not maintain this model, and
a built delivery is not an endorsement by its project.

[`zh/`](zh/) holds the same files in Chinese, and [`concepts.md`](concepts.md)
fixes each term's Chinese rendering beside the file that defines it. Each
language is checked and built from its own directory.

```sh
archpub check publications/architecture-publisher/en/model.json --repo <architecture-publisher checkout>
archpub build publications/architecture-publisher/en/model.json --repo <architecture-publisher checkout> --out build/architecture-publisher/en
```

Checking and building the work needs the Architecture Publisher releases and the Typst that the repository's
[README](../../README.md) names.

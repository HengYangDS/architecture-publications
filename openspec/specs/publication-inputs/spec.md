# publication-inputs Specification

## Purpose

Keep architecture publication inputs independently owned and reproducible
through pinned source objects, exact member custody and explicit editorial
identity, without drawing-specific code or effects in source products.

## Requirements

### Requirement: Source repositories remain read-only

Publication SHALL select explicit pinned source material without adding drawing
files, executing source-owned diagram code or changing source repository state.

#### Scenario: A source product has no diagram integration

- **WHEN** the external editor selects existing design and source objects
- **THEN** standard publication input is produced outside that product
- **AND** source Git state remains unchanged

### Requirement: Editorial identity is separate from source authority

Editorial input SHALL preserve selected source identity and qualifiers while
naming its independent editor. A rendered or mechanically valid work SHALL NOT
imply source endorsement or current implementation acceptance.

#### Scenario: Preserved input is published by an external editor

- **WHEN** an external work uses an exact original input
- **THEN** its origin and source pins remain inspectable
- **AND** editorial and source acceptance remain separately recorded

### Requirement: Preserved originals do not become active compatibility code

The editorial repository SHALL distinguish current local members from originals
retained in its exact Git preservation commit. Both SHALL keep their declared
member hashes. An original in a format the current publisher no longer reads
SHALL be retained in Git rather than kept as a current file. Input
qualification SHALL use native behavior, coverage, static analysis and
formatting without executing either source product.

#### Scenario: A removed adapter is needed for recovery

- **WHEN** a historical member is selected with Git storage
- **THEN** its original bytes are verified at the preservation commit
- **AND** the member is not required as executable code in the current worktree

#### Scenario: A work moves to the current model format

- **WHEN** a work's former inputs are recorded with Git storage
- **THEN** every recorded original verifies at the preservation commit
- **AND** the work's current files are only its model, its description and its
  custody record

### Requirement: Each work is one pinned Architecture Model

Each work SHALL hold, in each of its languages, one Architecture Model that the
current Architecture Publisher reads, every one pinned to the same full commit
of the described repository, claiming at least one file, under one id no other
work uses. The input check SHALL verify that identity without running the
publisher or the described product; resolving claims and cited files at the
revision remains the publisher's check against a checkout.

#### Scenario: A work declares a usable model

- **WHEN** the input check reads a work whose model in each language has the
  publisher's format and version, a full commit revision and at least one
  claimed file
- **THEN** the work passes
- **AND** no publisher, source product or network is invoked

#### Scenario: A model is not pinned exactly

- **WHEN** a work's model declares another format or version, an abbreviated or
  missing revision, or no claimed file
- **THEN** the input check fails for that work

#### Scenario: Two works publish under one id

- **WHEN** two works declare the same model id
- **THEN** the input check fails

### Requirement: Model prose describes the architecture

A work's model text, its title, question, summary, scope, limits, view
questions and details, SHALL describe the architecture and what the model
covers and leaves out. It SHALL NOT state that sources were verified or by
which digest; the publisher's manifest records each cited file's digest at the
pinned revision.

#### Scenario: A reader sees a work's limits

- **WHEN** the print edition sets a work's scope and limits
- **THEN** they name what the model covers and leaves out
- **AND** no line claims that a source was verified

### Requirement: Every view has a title

Each view of a work SHALL declare a short title of its own, different from the
model's title, that names what the view shows, so that its plate, its page
panel, the page's list of panels and its full viewer name that view.

#### Scenario: A view without a title

- **WHEN** a work's model declares a view with a question but no title
- **THEN** the input check fails and names that view

### Requirement: A work may hold its guide

A work MAY hold the guide its model names in `guide`: an Archify explainer
draft at `<directory>/<name>.archify.md`, in a directory of its own beside the
model. The input check SHALL admit that directory, and SHALL fail a work whose
model names a guide the work lacks or a path of another shape, or whose guide's
directory holds anything but regular files. Which files the draft names and
whether its citations hold remain the publisher's check.

#### Scenario: A named guide

- **WHEN** a work's model names `guide/guide.archify.md` and the work holds that
  draft and the diagram it names in `guide/`
- **THEN** the work passes

#### Scenario: A named guide that is missing

- **WHEN** a work's model names `guide/guide.archify.md` and the work does not
  hold it
- **THEN** the input check fails for that work

#### Scenario: A guide outside a directory of its own

- **WHEN** a work's model names `guide.archify.md`, `../guide/guide.archify.md`
  or `guide/parts/guide.archify.md`
- **THEN** the input check fails for that work

#### Scenario: An unnamed directory

- **WHEN** a work holds a directory its model does not name as its guide's
- **THEN** the input check fails for that work

#### Scenario: A link or a directory inside the guide's directory

- **WHEN** a work's guide directory holds a symbolic link or a directory
- **THEN** the input check fails for that work

### Requirement: Every view has a summary

Each view of a work, in each of its languages, SHALL declare a summary that
answers the view's question from what its model says about the parts it shows,
so that a plate whose figure leaves part of the body explains that figure.

#### Scenario: A view without a summary

- **WHEN** a work's model in any of its languages declares a view with no
  summary, or one that is blank
- **THEN** the input check fails and names that view

### Requirement: A work holds each of its languages in a directory of its own

A work SHALL hold each of its languages, the source language included, in a
directory named by its model's language: the locale's language subtag,
lowercase, such as `en/` and `zh/`. Every language directory SHALL hold the
same files at the same paths, and every model SHALL name its locale and the
work's id and revision. Beside them a work SHALL hold only its README, an
optional custody record and, in more than one language, `concepts.md`, the
table of term renderings across them.

#### Scenario: A work in English and Chinese

- **WHEN** a work holds `en/` with an `en` model and `zh/` with a `zh-CN` model,
  both of the work's id and revision and with the same files, and holds
  `concepts.md` beside them
- **THEN** the work passes

#### Scenario: A directory not named by its model's language

- **WHEN** a work holds `zh-CN/`, or a `zh/` that holds an `en` model
- **THEN** the input check fails for that work

#### Scenario: Languages that hold different files

- **WHEN** `zh/` lacks a diagram that `en/` holds in its guide
- **THEN** the input check fails for that work

#### Scenario: A language that lags another

- **WHEN** the model in `zh/` names another revision than the model in `en/`
- **THEN** the input check fails for that work

#### Scenario: Two languages without a term table

- **WHEN** a work holds `en/` and `zh/` but no `concepts.md`
- **THEN** the input check fails for that work

#### Scenario: A model at the work's root

- **WHEN** a work holds `model.json` beside its language directories
- **THEN** the input check fails for that work

### Requirement: A work's README and term table name its subject and pin

A work's README SHALL open with its model's title as its heading and name the
full revision the work pins. Its term table SHALL open with that title followed
by ": term renderings" and name the revision's first seven characters. The
title is that of the model in English, or in the work's first language when it
has none.

#### Scenario: A README and a term table of the work's pin

- **WHEN** a work's README opens with `# Shop` and names its full revision, and
  its `concepts.md` opens with `# Shop: term renderings` and names the
  revision's first seven characters
- **THEN** the work passes

#### Scenario: A README left behind by a new pin

- **WHEN** a work's models pin a revision its README does not name
- **THEN** the input check fails for that work

#### Scenario: A term table under another heading

- **WHEN** a work's `concepts.md` opens with another heading than its title
  followed by ": term renderings"
- **THEN** the input check fails for that work

### Requirement: Works name roles, not kinds of holder

A work's Chinese text SHALL name a role by the role, as 「角色」, 「审阅者」 or 「运维者」, and SHALL NOT use 「人员」 or
「审阅人」, which presume that the role's holder is a person. A test SHALL refuse both words in every file of a
work's Chinese directory and in its term table.

#### Scenario: A tier of roles

- **WHEN** a Chinese model labels the tier of its author and reviewer
- **THEN** the label is 「角色」 and the test passes

#### Scenario: A reviewer named as a person

- **WHEN** a Chinese guide says 「审阅人」
- **THEN** the test fails and names the file and the line

### Requirement: One question table

The repository SHALL hold one question table, `questions/question-table.json`, of the questions a work is
checked against. Each entry SHALL have an id unique in the table, the lens it belongs to, one of product,
architecture and project, the roles that ask it, newcomer or evaluator or both, and its question; an entry MAY
name the one genre of repository it applies to. A test SHALL refuse a table that breaks any of these.

#### Scenario: Two entries share an id

- **WHEN** the table holds two entries with the same id
- **THEN** the test fails and names the id

#### Scenario: An entry no role asks

- **WHEN** an entry names no role that asks it
- **THEN** the test fails and names the entry

### Requirement: A work states its overview in its model

A work MAY state its overview in each of its models, as the statement the
publisher draws. The input check SHALL fail a model whose `overview` names a
file or is no statement. Beside its guide's directory, a language directory
SHALL hold no file other than its model.

#### Scenario: A stated overview

- **WHEN** a work's model states an overview and its language directory holds the model and the guide's directory alone
- **THEN** the work passes

#### Scenario: A named composition

- **WHEN** a work's model names `overview.typ` in `overview`
- **THEN** the input check fails for that work and says that the overview is stated in the model

#### Scenario: A Typst file beside the model

- **WHEN** a language directory holds a `.typ` file
- **THEN** the input check fails for that work

### Requirement: The languages of a work state one overview

The overviews that the models of one work state SHALL have one shape: the same
blocks, steps, stations and items at the same places, and at each place the
same identifier and the same reference to a point, a view or a part. The input
check SHALL fail a work whose languages differ in it and SHALL name the first
place that differs.

#### Scenario: A reference one language lacks

- **WHEN** the English statement names a view at a station and the Chinese statement names none there
- **THEN** the input check fails for that work and names that station's `view`

#### Scenario: The same statement in other words

- **WHEN** two languages state the same blocks with the same identifiers and references, and every text differs
- **THEN** the work passes

### Requirement: A work's summary does not open with its name

A work's question and summary, in each of its languages, SHALL open with what is
asked or done and not with the first word of the work's title, or the whole
title where the title has no space, because the cover sets the title directly
above them.

#### Scenario: A summary that opens with the work's name

- **WHEN** a work's model in any of its languages has a summary that begins with the first word of its title, as a word of its own
- **THEN** the input check fails for that work

#### Scenario: A question that opens with the work's name

- **WHEN** a work's model in any of its languages has a question that begins with the first word of its title, as a word of its own
- **THEN** the input check fails for that work

#### Scenario: A summary that opens with what the work does

- **WHEN** a work's question and summary begin with any other word
- **THEN** the work passes

### Requirement: Every view is reached from its work's overview

Each view a work's model declares, in each of its languages, SHALL be named by
an element of the work's overview statement: a step, a station, a block or a
further course that carries the view's id as `view`.

#### Scenario: A view the overview names

- **WHEN** a work's model declares a view and a block of its overview carries
  that view's id as `view`
- **THEN** the work passes

#### Scenario: A view the overview names nowhere

- **WHEN** a work's model declares a view that no element of its overview names
- **THEN** the input check fails for that work

### Requirement: A work on GitHub or GitLab states its address once

A work whose repository's address is an `https` address on `github.com` or
`gitlab.com` SHALL NOT state `repository.browse` in any of its languages:
Architecture Publisher derives the browse template from that address. A work on
another host MAY state it.

#### Scenario: A template beside a GitHub address

- **WHEN** a work's model states `url: "https://github.com/o/shop.git"` and a
  `browse` template
- **THEN** the input check fails for that work

#### Scenario: A GitHub address alone

- **WHEN** a work's model states `url: "https://github.com/o/shop.git"` and no
  `browse`
- **THEN** the work passes

#### Scenario: A template beside an address on another host

- **WHEN** a work's model states `url: "https://git.example.invalid/o/shop"` and a
  `browse` template
- **THEN** the work passes

### Requirement: The languages of a work state each component's details alike

The models of one work SHALL state, for each component, the same number of
details, and in them the same version numbers, such as `11.0.0` or
`0.2.0-beta.14`, each as often. The input check SHALL fail a work whose
languages differ in either and SHALL name the component.

#### Scenario: A detail stated twice in one language

- **WHEN** the English model gives a component one detail and the Chinese model gives it the same fact under two
  keys
- **THEN** the input check fails for that work and names that component

#### Scenario: A version one language did not follow

- **WHEN** the English model states a component's release as `11.0.0` and the Chinese model states `10.3.0` in that
  component's details
- **THEN** the input check fails for that work and names that component

#### Scenario: The same details in other words

- **WHEN** two languages state each component's details in their own words, with the same version numbers
- **THEN** the work passes

### Requirement: The languages of a work state each guide figure alike

The guide figures of one work SHALL have, in every language, the structure of the first language's figure of the
same name, and at every place the same value, except the readers' texts (`title`, `subtitle`, `label`, `sublabel`,
`detail`, `items`, `service`, `tag`, and `name` under `spans`) and the figure's locale, which SHALL be its model's.
The input check SHALL fail a work whose languages differ elsewhere and SHALL name the figure and the first place.

#### Scenario: A figure in other words

- **WHEN** the Chinese figure translates every title, label and detail of the English one and keeps every other
  value
- **THEN** the work passes

#### Scenario: A figure that cites another range

- **WHEN** a source in the Chinese figure names another `line` than the English one
- **THEN** the input check fails for that work and names the figure and that source's `line`

#### Scenario: A figure that links another state

- **WHEN** a transition in the Chinese figure goes `from` another state than the English one
- **THEN** the input check fails for that work and names that transition's `from`

#### Scenario: A figure that keeps another language's locale

- **WHEN** the Chinese figure translates every text of the English one but keeps `meta.locale` `en`
- **THEN** the input check fails for that work and names the figure, its locale and its model's

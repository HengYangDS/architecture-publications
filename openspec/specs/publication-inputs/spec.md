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

A work's model SHALL declare a non-empty title. Each view of a work SHALL
declare a short title of its own, different from the model's title once both
are trimmed, that names what the view shows, so that its plate, its page panel,
the page's list of panels and its full viewer name that view.

#### Scenario: A view without a title

- **WHEN** a work's model declares a view with a question but no title
- **THEN** the input check fails and names that view

#### Scenario: A view titled as the work

- **WHEN** a view's title, trimmed, is the model's title, trimmed
- **THEN** the input check fails and names that view

#### Scenario: A model without a title

- **WHEN** a work's model has no title or a blank one
- **THEN** the input check fails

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
has none. A leading byte-order mark and CRLF line endings SHALL NOT change the
heading.

#### Scenario: A README and a term table of the work's pin

- **WHEN** a work's README opens with `# Shop` and names its full revision, and
  its `concepts.md` opens with `# Shop: term renderings` and names the
  revision's first seven characters
- **THEN** the work passes

#### Scenario: A README and a term table with a byte-order mark and CRLF line endings

- **WHEN** a work's README and `concepts.md` begin with a byte-order mark and use CRLF line endings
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
checked against. Each entry SHALL be an object with an id unique in the table and a string of
lower-case slug, the lens it belongs to, one of product, architecture and project, the roles that ask
it, newcomer or evaluator or both, and its question; an entry MAY name the one genre of repository it
applies to. A test SHALL refuse a table that breaks any of these.

#### Scenario: Two entries share an id

- **WHEN** the table holds two entries with the same id
- **THEN** the test fails and names the id

#### Scenario: An entry no role asks

- **WHEN** an entry names no role that asks it
- **THEN** the test fails and names the entry

#### Scenario: An entry that is not an object

- **WHEN** the table holds an entry that is a string, a list or `null`
- **THEN** the test fails and says so

#### Scenario: An id that is not a string

- **WHEN** an entry's id is a list or a number that would read as a slug
- **THEN** the test fails and names the id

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
above them. A first word of Latin letters followed directly by Chinese or Korean
text SHALL count as opening with the name.

#### Scenario: A summary that opens with the work's name

- **WHEN** a work's model in any of its languages has a summary that begins with the first word of its title, as a word of its own
- **THEN** the input check fails for that work

#### Scenario: A summary that opens with a Latin title followed by Chinese or Korean text

- **WHEN** a work's model has a summary that begins with the first word of its title, of Latin letters, followed directly by a Chinese or Korean character
- **THEN** the input check fails for that work

#### Scenario: A question that opens with the work's name

- **WHEN** a work's model in any of its languages has a question that begins with the first word of its title, as a word of its own
- **THEN** the input check fails for that work

#### Scenario: A summary that opens with what the work does

- **WHEN** a work's question and summary begin with any other word
- **THEN** the work passes

### Requirement: Every view is reached from its work's overview

Each view a work's model declares, in each of its languages, SHALL have an id
that is a non-empty string and unique in its model, and SHALL be named by an
element of the work's overview statement: a step, a station, a block or a
further course that carries the view's id as `view`. Every `view` an element of
the overview carries SHALL be the id of a view the model declares, so that the
overview reaches no view the model lacks. The model's views SHALL be a list.

#### Scenario: A view the overview names

- **WHEN** a work's model declares a view and a block of its overview carries
  that view's id as `view`
- **THEN** the work passes

#### Scenario: A view the overview names nowhere

- **WHEN** a work's model declares a view that no element of its overview names
- **THEN** the input check fails for that work and names the view

#### Scenario: An overview that names a view the model does not declare

- **WHEN** an element of a work's overview carries as `view` an id that no view of its model declares
- **THEN** the input check fails for that work and names the id

#### Scenario: A view declared twice

- **WHEN** a work's model declares two views with one id
- **THEN** the input check fails and names the view

#### Scenario: A view without an id

- **WHEN** a view has no id or an id that is not a string
- **THEN** the input check fails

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

The guide figures of one work SHALL be JSON objects. They SHALL have, in every
language, the structure of the first language's figure of the same name and the
same values, except the readers' texts (`title`, `subtitle`, `label`,
`sublabel`, `detail`, `items`, `service`, `tag`, and `name` under `spans`) and
the locale, which SHALL be its model's in a work of one language too. The input
check SHALL fail a work that differs elsewhere and SHALL name the figure and the
place.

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

#### Scenario: A figure of a work in one language

- **WHEN** a work in one language holds a guide figure whose `meta.locale` is not its model's
- **THEN** the input check fails for that work and names the figure, its locale and its model's

#### Scenario: A guide figure that is not an object

- **WHEN** a guide figure is `null`, a list or a scalar
- **THEN** the input check fails for that work and names the file

### Requirement: A term table's sources exist at its pin

In a term table's Source column, every code span SHALL be a file or directory path of the described
repository that exists at the work's pinned revision. Any other source, such as the work's own model
or guide, a symbol, or a film's file, SHALL be written without code spans. A check against a checkout,
`npm run check:concepts -- publications/<work> --repo <checkout>`, SHALL fail naming each path the
revision lacks; the input check does not read the column, because it runs without a checkout.

#### Scenario: Every source exists at the pin

- **WHEN** every code span in a work's Source column is a path the checkout holds at the pinned revision
- **THEN** the check passes

#### Scenario: A source the pin lacks

- **WHEN** a Source cell names a path the pinned revision does not hold
- **THEN** the check fails and names the work, the path and the revision

#### Scenario: A source that is not a path

- **WHEN** a Source cell names the work's own model or a symbol in code spans
- **THEN** the check fails for that path

#### Scenario: A checkout without the pin

- **WHEN** the checkout does not hold the pinned commit
- **THEN** the check fails and names the revision

### Requirement: A model's components are objects and their claims are paths

A model's components SHALL be a list of objects. A component's `files`, where it
states one, SHALL be a list of non-empty strings, and a model SHALL claim at
least one file. A component's `id`, where it is a non-empty string, SHALL be
unique in its model. The input check SHALL fail a model whose components are not
a list, whose component is not an object, whose `files` is not a list, whose
claimed file is not a non-empty string, or that declares one non-empty string
component id twice.

#### Scenario: A model claims no file

- **WHEN** a work's model claims no file at all
- **THEN** the input check fails for that work

#### Scenario: A component's files are not a list

- **WHEN** a component's `files` is a string or an object
- **THEN** the input check fails for that work and names the component

#### Scenario: A claimed file that is not a name

- **WHEN** a claimed file is empty or not a string
- **THEN** the input check fails for that work

#### Scenario: A component id declared twice

- **WHEN** a work's model declares two components with one id
- **THEN** the input check fails for that work and names the component

### Requirement: A custody record's object ids are full Git object ids

A work's custody record SHALL name `sourceCommit`, `sourceTree` and `preservationCommit` by full Git object
ids: 40 lower-case hexadecimal characters for a SHA-1 repository or 64 for a SHA-256 one, the same form the
model's pin takes. A custody member whose target ends in `.json` SHALL parse as JSON; the input check SHALL
fail naming the member when it does not.

#### Scenario: A custody record of a SHA-256 repository

- **WHEN** a work's custody record names its commits and tree by 64 lower-case hexadecimal characters
- **THEN** the work passes

#### Scenario: An abbreviated custody id

- **WHEN** a custody record's `sourceCommit`, `sourceTree` or `preservationCommit` is abbreviated or not
  lower-case hexadecimal
- **THEN** the input check fails for that work

#### Scenario: A custody member that is not JSON

- **WHEN** a custody member's target ends in `.json` and does not parse
- **THEN** the input check fails and names the member

### Requirement: A custody member held in Git is read from the preservation commit

A custody member whose `storage` is `git` SHALL be read from the preservation commit at the member's path
below the repository root. The input check SHALL fail naming the member and the commit when it cannot read the
member there, whether the commit is unknown or does not hold that path.

#### Scenario: A custody member the preservation commit does not hold

- **WHEN** a custody member is held in Git and its preservation commit is unknown or does not hold its path
- **THEN** the input check fails and names the member and the preservation commit

#### Scenario: A git-held member of a SHA-256 repository

- **WHEN** a custody record names its commits and tree by 64 lower-case hexadecimal characters and its member
  is held in Git
- **THEN** the work passes

### Requirement: A work's local files resolve inside its directory

A custody member's target and a model's style file SHALL resolve inside the work's directory, directly or
through a symbolic link. The input check SHALL fail naming the file when its path leaves the directory or when
it resolves, through a symbolic link, outside it. A symbolic link whose target lies inside the directory
SHALL pass.

#### Scenario: A custody member outside the work

- **WHEN** a custody member's target is `../outside.json`
- **THEN** the input check fails and names the target

#### Scenario: A custody member that links outside the work

- **WHEN** a custody member's target is a symbolic link inside the work directory that points to a file
  outside it
- **THEN** the input check fails and names the target

#### Scenario: A custody member that links inside the work

- **WHEN** a custody member's target is a symbolic link inside the work directory that points to a file
  inside it
- **THEN** the work passes

#### Scenario: A style file that links outside the work

- **WHEN** a model's style file is a symbolic link inside the language directory that points to a file
  outside it
- **THEN** the input check fails and names the style file

### Requirement: A work's overview is a statement in its model

A work MAY state its overview in each of its models, as the statement the publisher draws. When `overview` is
present it SHALL be a non-null, non-array object; any other value SHALL fail the input check, which says that the
overview is not a statement in the model. Beside its guide's directory, a language directory SHALL hold no file
other than its model.

#### Scenario: A stated overview

- **WHEN** a work's model states an overview and its language directory holds the model and the guide's directory alone
- **THEN** the work passes

#### Scenario: An overview that is not a statement

- **WHEN** a work's model gives `overview` a string, a number, null or a list
- **THEN** the input check fails for that work and says that the overview is not a statement in the model

#### Scenario: A Typst file beside the model

- **WHEN** a language directory holds a `.typ` file
- **THEN** the input check fails for that work

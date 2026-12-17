## ADDED Requirements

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
least one file. The input check SHALL fail a model whose components are not a
list, whose component is not an object, whose `files` is not a list, or whose
claimed file is not a non-empty string.

#### Scenario: A model claims no file

- **WHEN** a work's model claims no file at all
- **THEN** the input check fails for that work

#### Scenario: A component's files are not a list

- **WHEN** a component's `files` is a string or an object
- **THEN** the input check fails for that work and names the component

#### Scenario: A claimed file that is not a name

- **WHEN** a claimed file is empty or not a string
- **THEN** the input check fails for that work

## MODIFIED Requirements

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

### Requirement: Every view is reached from its work's overview

Each view a work's model declares, in each of its languages, SHALL have an id
that is a non-empty string and unique in its model, and SHALL be named by an
element of the work's overview statement: a step, a station, a block or a
further course that carries the view's id as `view`. The model's views SHALL be
a list.

#### Scenario: A view the overview names

- **WHEN** a work's model declares a view and a block of its overview carries
  that view's id as `view`
- **THEN** the work passes

#### Scenario: A view the overview names nowhere

- **WHEN** a work's model declares a view that no element of its overview names
- **THEN** the input check fails for that work

#### Scenario: A view declared twice

- **WHEN** a work's model declares two views with one id
- **THEN** the input check fails and names the view

#### Scenario: A view without an id

- **WHEN** a view has no id or an id that is not a string
- **THEN** the input check fails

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

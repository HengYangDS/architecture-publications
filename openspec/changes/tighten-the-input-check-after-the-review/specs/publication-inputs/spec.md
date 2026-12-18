## ADDED Requirements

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

## MODIFIED Requirements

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

## ADDED Requirements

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

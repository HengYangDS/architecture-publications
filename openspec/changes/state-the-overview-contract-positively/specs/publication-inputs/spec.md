## REMOVED Requirements

### Requirement: A work states its overview in its model

- **Reason**: Replaced by "A work's overview is a statement in its model", which states the accepted value and its
  refusal by shape.
- **Migration**: None; every work whose overview is a statement object already meets the new requirement.

## ADDED Requirements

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

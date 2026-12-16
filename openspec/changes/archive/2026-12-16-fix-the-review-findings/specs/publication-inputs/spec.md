## ADDED Requirements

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

## ADDED Requirements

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

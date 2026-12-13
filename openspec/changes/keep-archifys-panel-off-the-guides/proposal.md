## Why

Architecture Publisher 0.19.0, released on 2026-11-25, draws a work's page with Archify 3.3.0, which adds a footer
panel to every page: a GitHub star prompt and a feedback menu that writes to Archify's maintainer about a page whose
content is the work's. 3.3.0's parser refuses the `feedback_links=false` argument that would turn the panel off; the
first stable release that accepts it is Archify 3.3.5, which Architecture Publisher 0.27.0 takes. The holder decided
under the owner's delegation on 2026-11-24 that no published page shows the panel.

## What Changes

- Each of the twelve guides' `@meta` line asks for no panel (`feedback_links=false`).
- The changelog says so, and that the works are built with Architecture Publisher 0.27.0 or later.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None: the guides' text changes, not what the publications require of a work.

## Impact

Changed: the twelve guides (`publications/*/{en,zh}/guide/guide.archify.md`) and `CHANGELOG.md`. Built with
Architecture Publisher 0.27.0, the twelve works build and no page shows the panel; with an earlier publisher a guide
is refused for the argument.

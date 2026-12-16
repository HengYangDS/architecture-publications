## Context

See [proposal.md](proposal.md) and the delta in [specs/publication-inputs/spec.md](specs/publication-inputs/spec.md).
The input check compares a work's languages by their files, their pinned revision and the shape of their overview.
It does not read a component's `details`, the free key-value pairs a model gives each component, so a language can
keep a fact that another language has dropped or changed. That is how the Chinese model of the Data Department Work
Guidelines came to keep `版本: 10.3.0` beside `release: 11.0.0`: the last re-pin wrote the English keys into both
models and left the older Chinese keys standing.

## Goals / Non-Goals

**Goals:**

- Every work states each component's details once per language, and no language states a version another does not.
- Film Kit's work describes its repository at its newest release.
- The repository's own documents point at files that exist and describe the rules the repository follows.

**Non-Goals:**

- Re-pinning the Data Department Work Guidelines after its recorded history rewrite. Its DR-0008 says that the
  rewrite recreates `v11.0.0` on a new commit with the same tree, so the work's revision will need moving then;
  until it runs, `0ca79943` is the commit the tag names.
- Rewriting the trial records. They stay as committed; the index says which were corrected after their run.
- Publishing. The deliveries are rebuilt after this change lands, and their acceptance stays with the owner.

## Decisions

- **Compare the count and the version numbers, not the words.** Two languages say the same thing in other words,
  so the check cannot compare text. It can compare what does not translate: how many details a component states,
  and every version number in them, each as often. Both defects the review found are caught by one of these, and
  none of the six works fails it for any other reason. Comparing the detail keys instead would refuse every
  Chinese model that writes its keys in Chinese.
- **Keep the English key, drop the Chinese one, and read the source before choosing the text.** Where the two
  keys of one fact disagree, the English key's text was written at the current pin and the Chinese key's was not,
  but each pair is read against the guidelines at `0ca79943` before the older one is dropped, because two of them
  (`decision-records`, `check-inputs`) differ in more than wording.
- **Read the version from `VERSION`, not from an example in prose.** The stale `10.3.0` matches the example in the
  guidelines' README at the pin, which still read `v10.3.0` there. A component that names `VERSION` among its
  files takes its version from that file.
- **Re-pin Film Kit from the publisher's own drift report.** `archpub check --repo --against v0.47.1` lists each
  citation as same, shifted with its new range, or touched. The shifted ranges are moved as the report gives
  them; the one touched citation is read again; v0.47.1 joins the timeline because it changed the engine's
  writes, as v0.44.1 did.
- **Name the archive command where the contributing guide names the step.** `ethos lane archive-change` archives
  and commits in one step; an archive made by hand is refused at commit. The guide names the command and nothing
  about the refusal.

The new comparison is written into the existing input check beside the overview comparison. No installed tool
compares free key-value pairs across translations of one model: `archpub check` reads one model at a time, and the
tools listed by `tool-survey` for this capability do not read these models.

## Risks / Trade-offs

- A language that states a version as words, such as "eleven", is not compared. The works state versions in
  digits today; the check would need to learn the other form only if one adopts it.
- A detail that one language splits into two keys for readability now fails. That is the defect this change
  removes, so it is intended.

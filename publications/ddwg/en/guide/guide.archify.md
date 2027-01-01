# How do the Data Department work guidelines lead a reader to a rule, and how does a rule change? {#guide}

The guidelines are a documentation repository that members and Agents read without installing anything.[](source:readme-repo) One task map sends each work question to the topic that owns its rule, and eight topics, the charter first, hold those rules.[](source:map-open)[](source:profile-sources) A rule changes only through one official OpenSpec Change, which installed ETHOS admits and proves before each Forge publishes the release.[](source:gov-change)

- [Each rule has one owner](block:p-topics): navigation, examples, decision records and Contributing link to that owner and do not restate it.[](source:gd-owner)
- [The charter binds every topic](block:p-charter): four non-negotiable boundaries hold for all work, and risk sets the form of the record.[](source:charter-boundaries)[](source:charter-risk)
- [A change is admitted before it is written](block:p-change): a selected Change, an owned lane and exact-path admission come first.[](source:agents-change)
- [Passing checks do not show adoption](block:p-open): the evidence-bounded use claim bounds what a passing check or route proves.[](source:map-maintain)

@answer scope="DDWG v11.6.0 · commit 4fadfb5d · its documents, specs and configuration"
@meta locale=en style=editorial feedback_links=false
@source readme-start title="Start with your work question" path="README.md" lines=8:10
@source readme-repo title="A documentation repository" path="README.md" lines=15:18
@source agents-scope title="The Agent entry" path="AGENTS.md" lines=3:9
@source agents-change title="Before changing tracked files" path="AGENTS.md" lines=6:9
@source agent-contributing title="The route for a change" path="AGENTS.md" lines=15:15
@source map-open title="One page per work question" path="docs/README.md" lines=10:14
@source map-groups title="The task map's routes" path="docs/README.md" lines=16:87
@source map-route title="Follow the work through" path="docs/README.md" lines=87:97
@source map-maintain title="Maintain this repository" path="docs/README.md" lines=99:111
@source charter-purpose title="When to use the charter" path="docs/governance/charter.md" lines=10:19
@source charter-words title="How to read a rule" path="docs/governance/charter.md" lines=34:42
@source charter-authority title="Authority to act" path="docs/governance/charter.md" lines=78:94
@source charter-facts title="Authority about facts" path="docs/governance/charter.md" lines=96:105
@source charter-boundaries title="Four non-negotiable boundaries" path="docs/governance/charter.md" lines=113:130
@source charter-risk title="Form follows risk" path="docs/governance/charter.md" lines=152:160
@source charter-review title="Independent review" path="docs/governance/charter.md" lines=162:167
@source charter-version title="Guideline stewardship" path="docs/governance/charter.md" lines=212:220
@source decide-record title="Record the choice and next action" path="docs/governance/decide.md" lines=157:166
@source decide-act title="Once action begins" path="docs/governance/decide.md" lines=180:182
@source deliver-loop title="The working loop" path="docs/governance/deliver.md" lines=77:90
@source deliver-states title="Report the state reached" path="docs/governance/deliver.md" lines=92:110
@source deliver-urgent title="Emergencies and exceptions" path="docs/governance/deliver.md" lines=131:138
@source data-close title="Close the claim through delivery" path="docs/governance/data.md" lines=93:98
@source communicate-next title="Completion reports and undefined problems" path="docs/governance/communicate.md" lines=211:213
@source agent-model title="Agent execution" path="docs/governance/human-agent.md" lines=110:123
@source agent-uses title="Decisions owned by others" path="docs/governance/human-agent.md" lines=60:63
@source evolve-governance title="Rule changes follow Contributing" path="docs/governance/evolve.md" lines=77:79
@source records-register title="The register of decisions" path="docs/decisions/README.md" lines=20:39
@source dr4-decision title="DR-0004: the official lifecycle" path="docs/decisions/dr-0004-official-lifecycle.md" lines=22:36
@source dr5-decision title="DR-0005: close on delivered scope" path="docs/decisions/dr-0005-change-closure-scope.md" lines=29:34
@source dr5-alternatives title="DR-0005: rejected alternatives" path="docs/decisions/dr-0005-change-closure-scope.md" lines=36:44
@source gov-tasks title="How a task leaves a Change" path="openspec/config.yaml" lines=55:63
@source gov-links title="A Change's own relative links" path="openspec/config.yaml" lines=27:29
@source dr7-decision title="DR-0007: the topics are the normative text" path="docs/decisions/dr-0007-topics-are-the-normative-text.md" lines=28:34
@source gov-change title="The official Change and what ETHOS owns" path="openspec/config.yaml" lines=3:6
@source gov-authority title="What ETHOS owns" path="openspec/config.yaml" lines=4:5
@source gov-archive title="Archive the Change" path="docs/guides/land-and-publish.md" lines=95:106
@source gov-planes title="Two publication planes" path="docs/decisions/dr-0004-official-lifecycle.md" lines=44:46
@source gov-peers title="Each Forge's own evidence" path="openspec/specs/publication/spec.md" lines=34:42
@source gov-version title="Citations name a signed release tag" path="openspec/specs/publication/spec.md" lines=81:89
@source gov-checks title="The check command and the gate registry" path="CONTRIBUTING.md" lines=90:109
@source gov-no-code title="Repository code serves only a duty no installed check owns" path="openspec/specs/verification/spec.md" lines=47:59
@source contrib-audience title="Who Contributing is for" path="CONTRIBUTING.md" lines=3:8
@source contrib-owners title="One owner for every statement" path="CONTRIBUTING.md" lines=10:18
@source contrib-check title="What check runs" path="CONTRIBUTING.md" lines=90:96
@source contrib-spelling title="The spelling increment" path="CONTRIBUTING.md" lines=94:96
@source contrib-supply title="Make ETHOS available" path="CONTRIBUTING.md" lines=20:39
@source contrib-prepare title="Prepare the edition" path="docs/guides/publish-a-release.md" lines=22:24
@source contrib-cadence title="When to cut an edition" path="docs/guides/publish-a-release.md" lines=10:14
@source contrib-prove title="Prove, land and publish" path="docs/guides/land-and-publish.md" lines=15:30
@source contrib-cut title="Cut and tag the release" path="docs/guides/publish-a-release.md" lines=27:46
@source contrib-publish title="Create the Release" path="docs/guides/publish-a-release.md" lines=47:56
@source contrib-verify title="Verify the release" path="docs/guides/publish-a-release.md" lines=57:74
@source contrib-observe title="Observe each Forge's run" path="docs/guides/land-and-publish.md" lines=59:77
@source contrib-retire title="Retire the proposal ref" path="docs/guides/land-and-publish.md" lines=79:93
@source change-record title="A change's intent" path="CONTRIBUTING.md" lines=12:14
@source change-admission title="Admission before a write" path="CONTRIBUTING.md" lines=43:47
@source specs-index title="Where a promise lives" path="CONTRIBUTING.md" lines=12:13
@source gd-entry title="Task-oriented guidance discovery" path="openspec/specs/guidance-discovery/spec.md" lines=3:7
@source gd-owner title="Unique normative owner" path="openspec/specs/guidance-discovery/spec.md" lines=11:19
@source gd-install title="Reading needs no installation" path="openspec/specs/guidance-discovery/spec.md" lines=118:125
@source verification-proof title="Installed proof verifies the source" path="openspec/specs/verification/spec.md" lines=32:38
@source verification-isolation title="Review and protected CI are isolated" path="openspec/specs/verification/spec.md" lines=10:16
@source verification-review title="Reader interpretation is reviewed" path="openspec/specs/guidance-discovery/spec.md" lines=144:157
@source publication-identity title="Versions follow the public surface" path="openspec/specs/publication/spec.md" lines=11:17
@source publication-history title="Published history changes only by a recorded exception" path="openspec/specs/publication/spec.md" lines=92:100
@source profile-sources title="The normative sources" path=".ethos/profile.toml" lines=5:14
@source release-peers title="The release declaration" path=".ethos/release.toml" lines=1:22
@source mise-supply title="The locked ETHOS supply" path=".config/mise/config.toml" lines=3:8
@source gates-registry title="The proof sets" path="system/gates.toml" lines=5:13
@source ci-projection title="Generated pipelines" path=".config/checks/ci-projection/policy.toml" lines=1:16
@source ci-platform title="One platform, ARM macOS" path=".config/ci/verification.toml" lines=9:13
@source github-job title="The GitHub job" path=".github/workflows/ci.yml" lines=36:43
@source security-report title="A private report" path="SECURITY.md" lines=3:8
@source skill-readme title="The optional Skill" path=".agents/skills/README.md" lines=3:5
@source version-file title="VERSION" path="VERSION" lines=1:1
@source changelog-intro title="Earlier editions had no release tags" path="CHANGELOG.md" lines=10:11
@source changelog-400 title="The 4.0.0 release" path="CHANGELOG.md" lines=1733:1770
@source changelog-1100 title="The 11.0.0 release" path="CHANGELOG.md" lines=382:421
@source changelog-1160 title="The 11.6.0 release" path="CHANGELOG.md" lines=15:34
@source changelog-1150 title="The 11.5.0 release" path="CHANGELOG.md" lines=36:49
@source changelog-1140 title="The 11.4.0 release" path="CHANGELOG.md" lines=51:79
@source changelog-1130 title="The 11.3.0 release" path="CHANGELOG.md" lines=80:218
@source changelog-1120 title="The 11.2.0 release" path="CHANGELOG.md" lines=220:289
@source changelog-1110 title="The 11.1.0 release" path="CHANGELOG.md" lines=291:380

## Who reads the guidelines, and where do they start? {#p-readers}

Members and Agents read the same pages, and reading needs no installed software.[](source:readme-repo)[](source:gd-install)

@diagram architecture id=readers-map source=readers.architecture.json

@steps id=readers-steps
| step-rd-members | Members and Agents | Start from a work question; the home page leads to the task map and does not repeat its topic list.[](source:readme-start)[](source:gd-entry) | readers-map | rd-members |
| step-rd-agents | Agent entry | An Agent runs `ethos status` and follows the guidance it reports; before changing tracked files it obtains exact-path admission, and it reads Contributing for the route.[](source:agents-scope)[](source:agents-change)[](source:agent-contributing) | readers-map | rd-agents |
| step-rd-map | Task map | Each work question goes to the topic that owns it; an urgent failure or breach has the first route.[](source:map-open) | readers-map | rd-map |
| step-rd-contributing | Contributing | Holds the commands for maintainers who change, check or publish, and links the one owner of every other kind of statement.[](source:contrib-audience)[](source:contrib-owners) | readers-map | rd-contributing |
| step-rd-skill | Department Skill | Optional for an Agent in another project; it states no rule and leads to the task map at the release that project names.[](source:skill-readme) | readers-map | rd-skill |
| step-rd-security | Security | A security or privacy problem goes to a private report, never to a public issue or pull request.[](source:security-report) | readers-map | rd-security |

## Which topic owns which work question? {#p-topics}

The task map groups its routes by the kind of work. A reader opens only the topic needed for the next decision and stops when authority, target or critical facts are missing.[](source:map-route)

@diagram tree id=topics-tree source=topics.tree.json

@steps id=topics-steps
| step-tp-urgent | Urgent failure or breach | Goes straight to emergencies and exceptions, before any routine route.[](source:map-open) | topics-tree | tp-urgent |
| step-tp-direction | Direction and decisions | Establish authority and the risk level, frame a decision, or diagnose a failure.[](source:map-groups) | topics-tree | tp-direction |
| step-tp-delivery | Data and delivery | Qualify a data asset, change shared data, or close work against its completion conditions.[](source:map-groups) | topics-tree | tp-delivery |
| step-tp-collab | Collaboration and improvement | Prepare an update, escalate a risk, delegate to an Agent, coach a member, assess a period or a promotion, or improve a practice.[](source:map-groups) | topics-tree | tp-collab |
| step-tp-maintain | Maintain this repository | Contributing leads to the OpenSpec and ETHOS rules for changing this repository, and decision records keep choices that current rules alone cannot explain. The rewritten history map resolves an id that the 2026-12-28 rewrite replaced.[](source:map-maintain) | topics-tree | tp-maintain |

The ETHOS profile names the same eight topics as the repository's normative sources.[](source:profile-sources)

## What does the charter hold every topic to? {#p-charter}

Read the charter when the question is who may decide, which facts can be trusted or which boundary must hold.[](source:charter-purpose) The same rule words bind members and their Agents, and risk decides the form of the work, not whether a duty exists.[](source:charter-words)[](source:charter-risk)

The four non-negotiable boundaries are the conditions under which colleagues can rely on one another.[](source:charter-boundaries)

@facts
| Tell the truth | No fabricated, hidden or selectively presented facts, and no uncertainty presented as certainty.[](source:charter-boundaries) |
| Stay in bounds | Subject, time, competence, permission, data, security, compliance and action limits hold.[](source:charter-boundaries) |
| Name the owner | Every judgment, decision, change and acceptance has an accountable person.[](source:charter-boundaries) |
| No false completion | Nothing is called complete, correct, usable or adopted without matching current evidence.[](source:charter-boundaries) |

Must and must not allow no departure. Should and should not set the default, which a stated reason may depart from; may leaves the choice to the responsible person.[](source:charter-words)

| Level        | When it applies                                                 | Minimum response                                                                                            |
| ------------ | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| L0 low risk  | Local, reversible work without an external commitment           | Conclusion, basis and action in one clear exchange                                                          |
| L1 standard  | Cross-role work, competing options or material uncertainty      | Problem, options, path and acceptance in the existing record                                                |
| L2 high risk | Production, funds, sensitive data, overwrite or irreversibility | Written decision, authorization, rollback, independent review and human acceptance[](source:charter-review) |

@callout level=note title="Two kinds of authority"
| Authority to act says who may decide; authority about facts says what establishes truth. Neither grants the other, and no Agent, tool or file can grant itself authority.[](source:charter-authority)[](source:charter-facts) |

## How do the topics hand work to each other? {#p-handoffs}

Each topic owns its rules and links to the topic that owns the next duty.[](source:map-open)

@diagram architecture id=handoffs-map source=handoffs.architecture.json

@steps id=handoffs-steps
| step-ho-agent | Human–AI work | An Agent builds the smallest sufficient model and checks the execution preconditions before it writes.[](source:agent-model) | handoffs-map | ho-agent |
| step-ho-uses | Quality and adoption | Owns the professional and use decisions that delegated work cannot make, and closes a data claim through delivery.[](source:agent-uses)[](source:data-close) | handoffs-map | ho-data |
| step-ho-decide | Analysis, decisions | A choice is recorded in the decision-document order; once action begins, delivery takes over.[](source:decide-record)[](source:decide-act) | handoffs-map | ho-decide |
| step-ho-deliver | Execution, delivery | Owns completion: once a decision is acted on, and for every completion report, its conditions, evidence limits and named states apply.[](source:decide-act)[](source:communicate-next)[](source:deliver-states) | handoffs-map | ho-deliver |
| step-ho-evolve | Practice, evolution | Holds the emergency route that urgent containment follows; a change to a rule still follows Contributing.[](source:deliver-urgent)[](source:evolve-governance) | handoffs-map | ho-evolve |

The working loop runs frame, analyze, decide, execute, verify and learn. These actions guide the work and may be combined or revisited, keeping every applicable duty.[](source:deliver-loop)

## Which specs state what the guidelines must do? {#p-specs}

Three capability specs in the OpenSpec workspace hold what the repository promises its readers, the projects that cite it and its maintainers; a work duty of members and Agents is stated only in its topic.[](source:specs-index)[](source:dr7-decision)

| Capability         | Concern                   | What it binds                                                                                                                                                                                     |
| ------------------ | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Guidance discovery | Find the right guidance   | One editable owner for each obligation, the two entries, the task map and a Skill that only routes[](source:gd-entry)[](source:gd-owner)                                                          |
| Verification       | Establish checked results | Installed ETHOS's full proof, a profile that declares no gates of its own, and review kept apart from protected CI[](source:verification-proof)[](source:verification-isolation)                  |
| Publication        | Publish or retire assets  | The public surface, the recorded history rewrite, each Forge's own release evidence, and citations by signed tag[](source:publication-identity)[](source:publication-history)[](source:gov-peers) |

A specification adds no authority over a topic and certifies no adoption.[](source:dr7-decision) The checks establish properties of the source; a reader's review still judges meaning.[](source:verification-review)

## How is a change proposed, checked and admitted? {#p-change}

Installed ETHOS owns attribution, the lane lease, admission, proof, acceptance and publication. It acts on current source, not remembered results.[](source:gov-authority)

@sequence id=change-flow title="One change, from proposal to publication"
| actor ch-maintainer | Maintainer | external |
| actor ch-change | Official Change | backend | source:change-record |
| actor ch-runtime | Installed ETHOS | security | source:change-admission |
| actor ch-forge | Selected Forge | cloud | source:gov-peers |
| phase | Propose |
| ch-maintainer | ch-change | proposal, design, deltas, tasks |
| ch-maintainer | ch-runtime | status, then an owned lane |
| phase | Write |
| ch-maintainer | ch-runtime | prewrite the exact paths |
| ch-runtime | ch-maintainer | pass | return |
| ch-maintainer | ch-runtime | signed commit through the hooks |
| phase | Prove and accept |
| ch-maintainer | ch-runtime | prove the exact HEAD | emphasis |
| ch-runtime | ch-maintainer | pass, block or unknown | return |
| ch-maintainer | ch-runtime | accept into dev |
| phase | Close |
| ch-maintainer | ch-change | archive as a new commit |
| ch-maintainer | ch-runtime | prove the archive commit |
| ch-maintainer | ch-forge | publish to this peer |

@steps id=change-steps
| step-ch-change | Official Change | Carries the proposal, design, specification deltas and task progress; a method pack or a decision record cannot replace it.[](source:change-record)[](source:dr4-decision) | change-flow | ch-change |
| step-ch-runtime | Installed ETHOS | Admits the exact paths just before a write, and its Git hooks admit each commit and push.[](source:agents-change)[](source:change-admission) | change-flow | ch-runtime |
| step-ch-prove | Installed ETHOS | Proof runs the full graph at the exact HEAD; a refusal is never bypassed by a raw push.[](source:contrib-prove) | change-flow | ch-runtime |
| step-ch-archive | Official Change | Acceptance into dev does not close delivery; the archive commit needs its own signature, proof and publication.[](source:gov-archive) | change-flow | ch-change |
| step-ch-forge | Selected Forge | Each peer is published and verified independently; one peer's result proves nothing about the other.[](source:gov-peers) | change-flow | ch-forge |

A relative link in a Change's own files resolves from `openspec/changes/<id>/` before archive and one directory deeper after it. The author writes `../../../` to reach the repository root and archive rewrites the depth.[](source:gov-links) Each step's evidence is written to the main checkout's `build/evidence/<Change>/` and stays while its Change is the current evidence owner.[](source:contrib-prove)

## What do the checks read? {#p-checks}

The repository has no package, test or check command of its own; installed ETHOS runs every check.[](source:contrib-check)[](source:gov-no-code)

| Check                          | Native input                                             |
| ------------------------------ | -------------------------------------------------------- |
| Markdown, JSON and YAML format | Installed ETHOS, with its shipped Prettier policy        |
| TOML format                    | Installed ETHOS, with its shipped Taplo policy           |
| Prose and department terms     | Vale, with the repository's spelling increment           |
| Local links and fragments      | Installed ETHOS's shipped link checks                    |
| External links                 | The declared `external-links` gate, run once per release |
| ETHOS installation             | Mise configuration and its lock                          |
| Generated CI                   | The verification parameters and runner declarations      |

The gate registry declares which of these the full graph runs and which waits for a release, and Contributing names `mise run check` as the one command.[](source:gates-registry)[](source:gov-checks) Mise installs the one locked ETHOS release, which supplies its own Node, formatters and prose and link tools.[](source:mise-supply)[](source:contrib-supply) The common model generates both Forges' pipelines from the parameters, and every hosted job runs the same full graph.[](source:ci-projection)[](source:github-job)

When a Change moves the locked ETHOS release, it runs `ethos status --json` on the lane and records the paradigm gaps it names. It also proves external links once, repairs every paradigm gap, and checks the `skills` gate's hold.[](source:gov-checks)

Both Forges run CI on one platform, ARM macOS.[](source:ci-platform)

## How is a release published on two Forges? {#p-release}

`VERSION` holds the one release identity, which the charter links to, and only the signed tag identifies the exact released content.[](source:gov-version)[](source:charter-version)[](source:version-file) An edition is cut when the department head asks for one, or when a citing project needs a change only a signed release tag can carry. Changes land on `dev` between editions.[](source:contrib-cadence)

@workflow id=release-flow title="One release on one selected Forge"
| rl-prepare | Prepare the release | backend |
| rl-prove | Prove and accept | security |
| rl-cut | Cut and tag | backend |
| rl-publish | Create the Release | external |
| rl-verify | Verify the release | backend |
| rl-prepare > rl-prove | |
| rl-prove > rl-cut | accepted |
| rl-cut > rl-publish | signed tag | emphasis |
| rl-publish > rl-verify | |

@steps id=release-steps
| step-rl-prepare | Prepare the release | Update `VERSION` under the official Change and keep notes under Unreleased, with no date before the cut.[](source:contrib-prepare) | release-flow | rl-prepare |
| step-rl-prove | Prove and accept | Prove the exact commit and land it; archive only when every declared obligation has evidence.[](source:contrib-prove)[](source:gov-archive) | release-flow | rl-prove |
| step-rl-cut | Cut and tag | Date the section, prove again, and after the selected Forge's source jobs pass, sign the annotated tag through `ethos land --release`. GitHub's protected branches accept a push only after the required check passes, so a head with no run there needs a proposal ref first.[](source:contrib-cut) | release-flow | rl-cut |
| step-rl-publish | Create the Release | The notes open with a `History:` line linking the comparison, the Release carries a title, and no download is attached.[](source:contrib-publish) | release-flow | rl-publish |
| step-rl-verify | Verify the release | Check that Forge's refs, Release and source jobs at the tag; keep the other peer's delivery open until its own checks pass.[](source:contrib-verify) | release-flow | rl-verify |

@facts
| GitLab | The organization's release plane[](source:gov-planes) |
| GitHub | An independent repository and CI/CD plane[](source:gov-planes) |
| Per peer | Release acceptance rests on that peer's own evidence, not a two-Forge transaction[](source:gov-peers) |
| Declared | The release declaration binds both peers and the accepted fast-forward mirror[](source:release-peers) |
| Unacquired run | A GitHub run no hosted runner took reads `unacquired` with gap `hosted_run_unacquired`, an open state, and is rerun once.[](source:contrib-observe) |
| Per-peer retirement | A peer whose preview stays unreadable is retired alone with `ethos publish --retire --peer PEER`; its failure holds only its own ref.[](source:contrib-retire) |

## Why one official Change, and when does it close? {#p-decisions}

A decision record keeps a lasting choice and its rejected alternatives, never tasks, commands or logs.[](source:records-register) DR-0004 and DR-0005 decide how a change is carried and when it closes; DR-0007 decides which text states a work duty.[](source:dr4-decision)[](source:dr5-decision)[](source:dr7-decision)

| Decision                    | Chosen                                                                               | Rejected                                                                            |
| --------------------------- | ------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| DR-0004: official lifecycle | One OpenSpec Change for intent; ETHOS for lanes, proof and publication {good:Chosen} | A private lifecycle, a method pack as the Change, a mirror-only peer {bad:Rejected} |
| DR-0005: closure scope      | Close a Change on its delivered tasks; withdraw the rest with a reason {good:Chosen} | Waiting for every environment, or checking unfinished tasks {bad:Rejected}          |
| DR-0007: normative text     | A work duty is stated only in its topic {good:Chosen}                                | Keeping both texts, or a rule for which one prevails {bad:Rejected}                 |

A task that leaves keeps its line, number and nesting without a checkbox, marked with why it left, and progress counts only the tasks kept.[](source:gov-tasks)[](source:dr5-alternatives)

## How did the guidelines get here? {#p-history}

Versioned releases begin with v4.0.0 on 2026-09-26; earlier branch editions had no release tags.[](source:changelog-intro)[](source:changelog-400) The timeline picks twenty-five releases that changed what members, Agents or maintainers read. The latest release, v11.6.0 of 2027-01-01, is the last of them.[](source:changelog-1160)

@diagram timeline id=history source=history.timeline.json title="How the guidelines got here"

## What is settled, and what is still open? {#p-open}

The source states its own open items and the limits of its checks.

| Area            | State                              | What that means                                                                                                                                        |
| --------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Reader routes   | Required {good:Editorial review}   | Representative member and Agent tasks must be walked through the routes; that review is not adoption.[](source:verification-review)                    |
| Unselected peer | Pending {caution:Its own evidence} | Its broken links stay pending in the Change; release acceptance rests on the selected Forge alone.[](source:gov-peers)[](source:contrib-verify)        |
| Spelling        | Temporary {caution:Increment}      | The repository keeps a spelling increment until shared spelling qualifies its corpus.[](source:contrib-spelling)                                       |
| Team use        | Not shown {caution:Outside source} | Checks, proof and publication do not show that members use the guidance; the evidence-bounded use claim bounds what they prove.[](source:map-maintain) |

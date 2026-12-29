# How does ETHOS let people and AI agents change a repository on evidence alone? {#guide}

ETHOS admits a change only on evidence: an official OpenSpec Change states the intent, fresh facts state the present, and only a passing plan admits an effect.[](source:kernel)[](source:product-kernel) A client's claim, a chat transcript or an earlier success never grants authority, because each effect rechecks it.[](source:mcp-authority)[](source:non-authorizing) The same small kernel governs ETHOS itself and every repository that adopts it.[](source:isomorphic)

- [It owns one judgment](block:p-context): whether a change may be admitted. Git, OpenSpec, CI and your other tools stay native.[](source:custom-code)[](source:native)
- [Any agent can resume a lane](block:p-lane) from Git, OpenSpec, fresh facts and Attestations, without a retelling.[](source:recovery)[](source:resume)
- [Every effect is compiled, judged, freshly admitted and applied by exact compare-and-swap](block:p-plan).[](source:invariants)
- [Each kind of evidence proves only its own plane](block:p-evidence), so local proof is not anti-forgery assurance.[](source:planes)[](source:proof-boundary)

@answer scope="ETHOS v0.3.0-beta.3 · commit 0c8543b · its source and its own documents · proof timings measured on 2026-11-19 under v0.2.0-beta.10"
@meta locale=en style=editorial feedback_links=false
@source kernel title="The kernel" path="README.md" lines=98:105
@source native title="What stays native" path="README.md" lines=24:27
@source visibility title="Visibility is not authority" path="README.md" lines=89:91
@source isomorphic title="Isomorphic governance" path="README.md" lines=31:36
@source status title="The bounded reader" path="README.md" lines=54:56
@source maturity-readme title="The kernel and the complete promise" path="README.md" lines=16:22
@source product-kernel title="The trust kernel" path="docs/governance/product-design-contract.md" lines=35:42
@source promise title="The promise" path="docs/governance/product-design-contract.md" lines=48:54
@source root-constraint title="Root constraint" path="docs/governance/product-design-contract.md" lines=61:71
@source custom-code title="Where ETHOS writes its own code" path="docs/governance/product-design-contract.md" lines=74:82
@source carrier title="OpenSpec, the only intent carrier" path="docs/governance/product-design-contract.md" lines=199:208
@source continuation title="One next action" path="docs/governance/product-design-contract.md" lines=257:263
@source reconcile title="One reconciler for every lane" path="docs/governance/product-design-contract.md" lines=351:353
@source new-entity title="Three questions before a new entity" path="docs/governance/product-design-contract.md" lines=398:409
@source surfaces title="The public surfaces" path="docs/governance/adoption-contract.md" lines=47:57
@source experience title="Experience as a kernel property" path="docs/governance/adoption-contract.md" lines=59:71
@source planes title="Evidence planes" path="docs/governance/product-design-contract.md" lines=442:447
@source independent title="When independent verification applies" path="docs/governance/product-design-contract.md" lines=447:452
@source non-authorizing title="Inputs, not authority" path="docs/governance/product-design-contract.md" lines=472:479
@source invariants title="Invariants" path="docs/governance/product-design-contract.md" lines=521:538
@source axioms title="Engineering axioms" path="system/axioms.md" lines=13:31
@source service title="One application service" path="docs/plans/terminal-governance-product-design.md" lines=402:405
@source recovery title="Recovery from repository evidence" path="docs/plans/terminal-governance-product-design.md" lines=420:422
@source resume title="Another agent resumes" path="docs/plans/terminal-governance-product-design.md" lines=171:175
@source route title="The remaining route" path="docs/plans/terminal-governance-product-design.md" lines=156:160
@source acceptance title="Task-based acceptance" path="docs/plans/terminal-governance-product-design.md" lines=424:428
@source mcp-authority title="Labels and earlier checks grant nothing" path="docs/architecture/mcp-server.md" lines=27:30
@source mcp-open title="MCP conformance still open" path="docs/architecture/mcp-server.md" lines=32:39
@source standards title="Standards enter by adapter" path="docs/architecture/protocol-contracts.md" lines=17:21
@source state-home title="Where state lives" path="docs/architecture/local-state.md" lines=18:26
@source runtime-home title="Runtime and hooks in the common directory" path="docs/architecture/local-state.md" lines=28:33
@source host-store title="The host store" path="docs/architecture/local-state.md" lines=52:56
@source lease-fields title="A Lease's four fields" path="docs/architecture/local-state.md" lines=143:150
@source adopt-writes title="What adoption writes" path="docs/architecture/adoption-profiles.md" lines=15:28
@source adopt-keeps title="Native configuration kept" path="docs/architecture/adoption-profiles.md" lines=60:67
@source adopt-pin title="A release build plans its own pin" path="docs/architecture/adoption-profiles.md" lines=35:38
@source adopt-preview title="Preview, then apply" path="docs/architecture/adoption-profiles.md" lines=69:78
@source first-change title="Before a tracked write" path="docs/guides/quickstart.md" lines=118:125
@source plan-contract title="The TransitionPlan contract" path="docs/architecture/transition-plan.md" lines=38:49
@source plan-steps title="The planning algebra" path="docs/architecture/transition-plan.md" lines=23:31
@source authorization title="Authorization and the expected HEAD" path="docs/architecture/runner-and-mutation.md" lines=21:24
@source write-boundary title="The write boundary" path="docs/architecture/runner-and-mutation.md" lines=26:35
@source candidate-train title="The candidate train" path="docs/architecture/runner-and-mutation.md" lines=37:42
@source stale title="A stale candidate base" path="docs/architecture/runner-and-mutation.md" lines=42:45
@source coordination title="Lanes that share a repository" path="docs/architecture/runner-and-mutation.md" lines=59:68
@source shared-proof title="One proof for every worktree" path="docs/architecture/runner-and-mutation.md" lines=75:78
@source archive title="Archiving the Change" path="docs/architecture/runner-and-mutation.md" lines=106:113
@source compensate title="Compensating a refused archive" path="docs/architecture/runner-and-mutation.md" lines=113:116
@source closeout title="Accepted-root closeout" path="docs/architecture/runner-and-mutation.md" lines=138:140
@source retire title="Retiring a landed lane" path="docs/architecture/runner-and-mutation.md" lines=95:99
@source runtime title="One selected runtime" path="docs/architecture/runner-and-mutation.md" lines=149:154
@source publish-preview title="The publication preview" path="docs/architecture/runner-and-mutation.md" lines=206:209
@source publish title="Publication to each peer" path="docs/architecture/runner-and-mutation.md" lines=215:221
@source verdict title="The closed verdict" path="docs/architecture/runner-and-mutation.md" lines=242:247
@source proof-gates title="Packaged gates and a repository's own" path="docs/reference/command-plane.md" lines=403:407
@source load-limit title="Readiness, then the host load" path="docs/reference/command-plane.md" lines=436:436
@source standard-proof title="Full proof of a frozen head" path="docs/reference/command-plane.md" lines=409:412
@source blank-lines title="Blank lines by format" path="docs/reference/configuration.md" lines=197:213
@source gates-floor title="The packaged proof sets" path="system/gates.toml" lines=5:7
@source preflight title="The readiness tier before the tests" path="src/ethos/adapters/gates/runner.py" lines=334:366
@source ready-set title="A bounded compatible ready set" path="src/ethos/adapters/gates/runner.py" lines=369:394
@source proof-boundary title="DR-0006: the decision" path="docs/decisions/dr-0006-proof-trust-boundary.md" lines=34:44
@source proof-alternatives title="DR-0006: rejected alternatives" path="docs/decisions/dr-0006-proof-trust-boundary.md" lines=46:53
@source paradigm-context title="DR-0012: the drift that was found" path="docs/decisions/dr-0012-repository-paradigm.md" lines=21:34
@source paradigm title="DR-0012: what the paradigm fixes" path="docs/decisions/dr-0012-repository-paradigm.md" lines=45:61
@source paradigm-gap title="DR-0012: what a gap blocks" path="docs/decisions/dr-0012-repository-paradigm.md" lines=72:72
@source paradigm-preview title="The paradigm repair's preview" path="src/ethos/repository/paradigm/repair.py" lines=72:73
@source paradigm-next title="The next action of a paradigm report" path="src/ethos/repository/paradigm/repair.py" lines=146:151
@source list-rule title="The Markdown list rule" path="src/ethos/repository/paradigm/markdown_spacing.py" lines=1:9
@source text-layout title="The canonical text layout" path="src/ethos/repository/paradigm/text_layout.py" lines=1:6
@source package-docstring title="A package marker's docstring" path="src/ethos/repository/paradigm/packages.py" lines=1:5
@source commitment title="Compiling the Commitment" path="src/ethos/adapters/openspec/commitment.py" lines=44:56
@source commitment-class title="Commitment" path="src/ethos/contracts/semantic.py" lines=225:230
@source facts-class title="Facts" path="src/ethos/contracts/semantic.py" lines=426:435
@source attestation-class title="Attestation" path="src/ethos/contracts/semantic.py" lines=283:296
@source plan-class title="TransitionPlan" path="src/ethos/contracts/plan.py" lines=181:193
@source node-class title="PlanNode" path="src/ethos/contracts/plan.py" lines=46:54
@source plan-inputs title="PlanInputs" path="src/ethos/contracts/plan.py" lines=91:98
@source prewrite title="The prewrite guard" path="src/ethos/adapters/admission/prewrite.py" lines=100:124
@source lane title="Starting a Work Lane" path="src/ethos/adapters/mutation/lane_lifecycle/start.py" lines=283:293
@source lane-status title="Inspecting a lane's status" path="src/ethos/application/lane/lifecycle.py" lines=44:46
@source worktree-record title="One worktree in a lane's status" path="src/ethos/adapters/repo/status/workspace.py" lines=392:407
@source hook title="One hook entry point" path="src/ethos/adapters/repo/hook/protocol.py" lines=48:107
@source staged-text title="The layout rules pre-commit admits" path="src/ethos/adapters/repo/hook/staged_text.py" lines=1:7
@source proof title="The proof of one HEAD" path="src/ethos/adapters/mutation/proof.py" lines=416:431
@source landing title="Landing on the candidate" path="src/ethos/adapters/mutation/landing.py" lines=58:71
@source push title="An exact push to one peer" path="src/ethos/adapters/mutation/publication/execution.py" lines=43:54
@source hosted-observe title="Observing hosted runs" path="src/ethos/application/publication/hosted.py" lines=1:5
@source hosted-runs title="One read of a peer's runs" path="src/ethos/adapters/mutation/publication/hosted_runs.py" lines=1:12
@source peers title="The declared peers" path=".ethos/release.toml" lines=12:25
@source profile-declaration title="ETHOS's own profile" path=".ethos/profile.toml" lines=1:7
@source python-range title="The supported Python versions" path="pyproject.toml" lines=1:7
@source python-declared title="A repository's own Python version" path="src/ethos/contracts/paradigm/paradigm.toml" lines=778:790
@source python-bound title="One lower bound in the version key" path="src/ethos/contracts/paradigm/declaration.py" lines=586:587
@source python-carrier title="A value the carrier sets itself" path="src/ethos/contracts/paradigm/declaration.py" lines=151:152
@source branch-roles title="The branch roles" path="src/ethos/contracts/paradigm/paradigm.toml" lines=86:93
@source parameters title="Per-file ceilings and the gate deadline" path="src/ethos/contracts/paradigm/paradigm.toml" lines=128:167
@source reporting title="Obligations that only report" path="src/ethos/contracts/paradigm/paradigm.toml" lines=10:20
@source changelog-first title="0.1.0-alpha.1, the first entry" path="CHANGELOG.md" lines=4419:4425
@source changelog-pinned title="0.3.0-beta.3, the pinned release" path="CHANGELOG.md" lines=15:49
@source windows title="Windows removed" path="CHANGELOG.md" lines=1197:1205
@source host-refusal title="Refusing an unsupported host" path="src/ethos/adapters/host.py" lines=8:11
@source quiet-host title="A quiet host skips an interval" path="src/ethos/adapters/gates/proof_slot.py" lines=198:200
@source structure-kept title="DR-0027: what each repository keeps" path="docs/decisions/dr-0027-common-semantic-structure.md" lines=135:138
@source structure-code title="DR-0027: no code before 0.2.0" path="docs/decisions/dr-0027-common-semantic-structure.md" lines=126:127

## Who uses ETHOS, and what does it own? {#p-context}

People, AI agents and programs reach the same operations, each through its own surface.[](source:surfaces) ETHOS promises preserved meaning, actionable uncertainty and recoverable results, not more governance.[](source:promise)

@diagram architecture id=context-map source=context.architecture.json title="Who reaches ETHOS, and what it touches"

@steps id=context-steps
| step-ctx-agents | AI agents | MCP and Skills carry the same result as the CLI and the Python SDK, with the same verdict in human and JSON views.[](source:surfaces)[](source:experience) | context-map | ctx-agents |
| step-ctx-service | Application service | One typed service serves every surface; a surface adapts only transport and presentation.[](source:service) | context-map | ctx-service |
| step-ctx-kernel | Trust kernel | ETHOS writes its own code only to compile intent and fresh facts into admitted, exact, attestable effects.[](source:custom-code)[](source:product-kernel) | context-map | ctx-kernel |
| step-ctx-spec | OpenSpec | The official Change is the sole tracked carrier of intent, design, specs and tasks; ETHOS keeps no second copy.[](source:carrier) | context-map | ctx-spec |
| step-ctx-git | Git | Effects reach Git only as exact compare-and-swap. Your domain model, CI provider, assistant host and issue tracker stay yours.[](source:invariants)[](source:native) | context-map | ctx-git |
| step-ctx-ci | CI and forges | Native CI syntax invokes the same proof capabilities and keeps each proof plane's identity.[](source:surfaces) | context-map | ctx-ci |
| step-ctx-standards | Standards and tools | SLSA, in-toto, Sigstore, Dagger, Temporal and others extend execution or projection; none replaces the kernel.[](source:standards) | context-map | ctx-standards |

## What does adopting ETHOS change in your repository? {#p-footprint}

Adoption writes one small declaration and, only where it is absent, the native OpenSpec configuration.[](source:adopt-writes)[](source:adopt-keeps) A release build also plans its own pin in `.config/mise/config.toml`, a step that only adds lines.[](source:adopt-pin) Everything else lives in the Git common directory, shared by every worktree, or in the host store.[](source:state-home)[](source:host-store)

@facts
| Platforms | macOS and Linux are the supported platforms.[](source:experience) The `ethos` console, `python -m ethos.cli` and the Git hooks refuse any other host before they read the repository.[](source:host-refusal)[](source:windows) |
| Python | The `ethos` package supports Python 3.12 through 3.14.[](source:python-range) A governed repository declares its own Python version: one `>=` lower bound in `requires-python`, and its own Ruff `target-version`.[](source:python-declared)[](source:python-bound)[](source:python-carrier) |
| Branch roles | `main` for release, `dev` accepted, `candidate/dev` the candidate, `work/` for lanes and `proposal/` for proposals[](source:branch-roles) |
| Per-file ceilings | 500 effective lines per code file and 500 nonblank lines per document, at most 1,000[](source:parameters) |
| Gate deadline | 600 seconds unless a gate declares its own, at most 7,200[](source:parameters) |

A repository may tighten any ceiling or deadline, or loosen one up to its bound with a stated reason.[](source:parameters) ETHOS's own declaration, `.ethos/profile.toml`, is seven lines.[](source:profile-declaration)

@code id=profile-declaration source=profile-declaration language=toml

@diagram tree id=footprint-tree source=footprint.tree.json

@steps id=footprint-steps
| step-fp-profile | Profile declaration | `.ethos/profile.toml` names the repository and its OpenSpec material; an existing OpenSpec configuration is kept byte for byte.[](source:adopt-writes)[](source:adopt-keeps) | footprint-tree | fp-profile |
| step-fp-state | State database | `ethos/state.sqlite` holds Leases, each with exactly four fields: lane, holder, generation and expiry.[](source:lease-fields) | footprint-tree | fp-state |
| step-fp-runtime | Runtimes and hooks | Immutable runtimes and hook launchers under `ethos/runtime`, which every linked worktree inherits.[](source:runtime-home) | footprint-tree | fp-runtime |
| step-fp-attestations | Attestation set | `refs/ethos/attestations-set` selects the durable Attestations; the other state here is re-observed, never truth.[](source:state-home) | footprint-tree | fp-attestations |

- [ ] Run `ethos status` in your repository and follow its one next action.[](source:status)
- [ ] Preview `ethos adopt --root <repo> --json` and review the exact file effects.[](source:adopt-preview)
- [ ] Apply with the reviewed `--expect-plan-digest` once no conflict remains.[](source:adopt-preview)
- [ ] Start a lane, then admit the paths of your first official Change before you edit them.[](source:first-change)

## What happens to one change? {#p-change}

Each command returns `pass`, `block` or `unknown`, and only `pass` lets it change anything.[](source:verdict)

@sequence id=change-flow title="One change, from a lane to every peer"
| actor seq-author | Change author | external |
| actor seq-lane | Work Lane | backend | source:write-boundary |
| actor seq-proof | Proof store | database | source:shared-proof |
| actor seq-candidate | Candidate branch | backend | source:candidate-train |
| actor seq-accepted | Accepted branch | backend | source:closeout |
| actor seq-peers | GitLab and GitHub | cloud | source:peers |
| phase | Write |
| seq-author | seq-lane | start a lane |
| seq-author | seq-lane | prewrite, then edit |
| seq-author | seq-lane | commit through the hooks |
| seq-author | seq-lane | archive the Change |
| phase | Prove |
| seq-author | seq-proof | prove the archived head | emphasis |
| phase | Land |
| seq-author | seq-candidate | land |
| seq-author | seq-accepted | close out | emphasis |
| phase | Publish |
| seq-author | seq-peers | publish |
| seq-peers | seq-author | applied, failed or pending | return |

@steps id=change-steps
| step-start | Work Lane | `ethos lane start` creates an owned branch and worktree from the candidate and records a Lease. Before each tracked write, `ethos lane prewrite` admits the exact paths.[](source:write-boundary)[](source:candidate-train) | change-flow | seq-lane | | seq-author-to-seq-lane-1,seq-author-to-seq-lane-2 |
| step-commit | Commits | Each Git hook runs one admission under the selected runtime, never the ambient `PATH`.[](source:hook)[](source:runtime) | change-flow | seq-lane | | seq-author-to-seq-lane-3 |
| step-prove | Proof store | `ethos lane archive-change` archives the Change, and `ethos prove --full --execute` runs every gate on that frozen head. The proof stays in the Git common directory, where every worktree reads it.[](source:archive)[](source:standard-proof)[](source:shared-proof) | change-flow | seq-proof | | seq-author-to-seq-lane-4,seq-author-to-seq-proof-1 |
| step-land | Candidate branch | `ethos land --apply` needs authorization, the expected HEAD and proof of that head.[](source:authorization)[](source:archive) | change-flow | seq-candidate | | seq-author-to-seq-candidate-1 |
| step-closeout | Accepted branch | `ethos land --closeout` audits the candidate first, then fast-forwards only with executed proof of its head.[](source:closeout) | change-flow | seq-accepted | | seq-author-to-seq-accepted-1 |
| step-publish | GitLab and GitHub | `ethos publish` pushes each peer with exact leases. If a later peer fails, the attested outcome names which peers applied, failed or are pending.[](source:publish) | change-flow | seq-peers | | seq-author-to-seq-peers-1,seq-peers-to-seq-author-1 |

## How does a lane live, and how does it recover? {#p-lane}

Lanes let people and agents change one repository at once. Seeing another lane grants no write, and a fast-forward land is the final arbiter.[](source:visibility)[](source:coordination) `ethos lane status --json` reports the lane topology and its foreign lanes.[](source:lane-status) Each entry of its `worktrees` names a worktree's role, whether it is locked and whether Git can prune it, with Git's reason for each.[](source:worktree-record)

@diagram lifecycle id=lane-life source=lane.lifecycle.json title="A Work Lane, from start to retirement"

@steps id=lane-steps
| step-lane-start | Lane started | `ethos lane start` creates an owned branch and worktree and records the Lease.[](source:write-boundary) | lane-life | lane-started |
| step-lane-write | Writing | Only the Lease holder writes, and only after prewrite admits the exact paths.[](source:write-boundary)[](source:lease-fields) | lane-life | lane-writing |
| step-lane-proven | Head proven | The archived head is proved once, and landing requires that proof.[](source:archive) | lane-life | lane-proven |
| step-lane-accepted | Head accepted | Land moves the candidate, and closeout moves the accepted branch with proof of its head. `ethos lane retire landed` then removes the clean lane.[](source:candidate-train)[](source:closeout)[](source:retire) | lane-life | lane-accepted |
| step-lane-stale | Stale base | If the candidate moved on, `ethos lane refresh-base` replays the lane onto it.[](source:stale) | lane-life | lane-stale |
| step-lane-refused | Proof refused | Compensation returns the archive to its exact pre-archive head; the author fixes, commits and archives again.[](source:compensate) | lane-life | lane-refused |
| step-lane-unowned | Lane unowned | A lapsed Lease keeps the Git content. One reconciler continues, transfers, reacquires, preserves, absorbs or retires the lane.[](source:reconcile) | lane-life | lane-unowned |

## What decides whether an effect runs? {#p-plan}

@diagram workflow id=plan-flow source=plan.workflow.json

@steps id=plan-steps
| step-inputs | Change, facts, Attestations | The plan reads only explicit values: no ambient files, clocks, network or processes.[](source:plan-contract) | plan-flow | plan-inputs |
| step-compile | Compile the plan | Resolves authority and contradictions, then orders checks, decisions and effects as a graph without cycles.[](source:plan-steps)[](source:plan-contract) | plan-flow | plan-compile |
| step-judge | Pass? | A missing fact, an unknown predicate or a contradiction ends in `unknown` or `block`.[](source:plan-contract) | plan-flow | plan-judge |
| step-effect | Run the effects | Each effect is one compare-and-swap that names its root, authority, precondition and expected state.[](source:plan-contract) | plan-flow | plan-effect |
| step-attest | Observe and attest | The adapter observes the result and returns immutable Attestations.[](source:plan-steps)[](source:plan-contract) | plan-flow | plan-attest |

Every result also names one next action: continue, await the user, blocked or done.[](source:continuation)

## What does one transition bind? {#p-kernel}

Equal inputs give a byte-identical plan, and its digest names it.[](source:plan-contract)

@diagram class id=kernel-map source=kernel.class.json title="What one transition binds"

@steps id=kernel-steps
| step-commitment | Commitment | The acceptance of one exact OpenSpec Change, compiled afresh and never stored.[](source:commitment-class)[](source:kernel) | kernel-map | kernel-commitment |
| step-facts | Facts | The repository, head and tree observed for this transition, never persisted as truth.[](source:facts-class) | kernel-map | kernel-facts |
| step-plan-record | TransitionPlan | Binds the digests of its inputs and orders its nodes.[](source:plan-inputs)[](source:plan-class) | kernel-map | kernel-plan |
| step-node | PlanNode | One check, decision or effect, with the nodes it depends on.[](source:node-class) | kernel-map | kernel-node |
| step-attestation | Attestation | Records the verdict and the digests it was judged on, and never mints authority.[](source:attestation-class) | kernel-map | kernel-attestation |

## Which parts carry it? {#p-parts}

Each arrow points from a part to a part it calls.

@diagram architecture id=parts-map source=parts.architecture.json

@steps id=parts-steps
| step-intent | OpenSpec intent | Compiles the Change's acceptance into a `Commitment`, never into a second schema.[](source:commitment)[](source:carrier) | parts-map | part-intent |
| step-plan | TransitionPlan | Orders checks, decisions and effects for one exact transition.[](source:plan-class) | parts-map | part-plan |
| step-prewrite | Prewrite admission | Refuses a tracked write from a protected root or from outside the owned lane.[](source:prewrite)[](source:write-boundary) | parts-map | part-prewrite |
| step-lane | Work Lane | An owned branch and worktree whose Lease names who may write.[](source:lane)[](source:write-boundary) | parts-map | part-lane |
| step-hooks | Hook protocol | Each native Git hook runs one admission under the selected runtime.[](source:hook)[](source:runtime) | parts-map | part-hooks |
| step-proof | Proof Attestation | Binds one exact HEAD, and every worktree reads the same proof.[](source:proof)[](source:shared-proof) | parts-map | part-proof |
| step-landing | Landing, acceptance | Lands on the candidate, then closeout promotes the proven head to accepted.[](source:landing)[](source:closeout) | parts-map | part-landing |
| step-publication | Peer publication | Previews both peers, then pushes each with exact leases; it never claims the two move together.[](source:publish-preview)[](source:push)[](source:peers)[](source:publish) | parts-map | part-publication |

## What does a full proof run, and where does its time go? {#p-proof}

The gates ETHOS packages for every repository run beside the gates a repository declares, all in one graph.[](source:proof-gates)[](source:gates-floor)

@diagram waterfall id=proof-run source=proof.waterfall.json title="One full proof, gate by gate"

@steps id=proof-steps
| step-proof-ready | Readiness gates | Every gate that is neither a test nor a package gate ran first, in parallel within capacity; a failure among them ends the proof before it waits.[](source:preflight)[](source:ready-set) | proof-run | proof-ready |
| step-proof-wait | Waiting for host load | The proof then waited 15 seconds, until two 1-minute load samples in a row were within the limit.[](source:load-limit) Since 0.2.0-beta.12, a sample within the limit taken before the readiness gates counts as the first of the two once it is at least one interval old.[](source:quiet-host) A proof that meets a quiet host and a free slot then skips that interval.[](source:quiet-host) | proof-run | proof-wait |
| step-proof-tests | Test and package gates | Tests and packaging ran last; one behavior gate took 901 of the proof's 1052 seconds.[](source:preflight) | proof-run | proof-tests |

## What does each kind of evidence prove? {#p-evidence}

ETHOS keeps eight evidence planes apart.[](source:planes)

@list id=evidence-planes
| Author identity |
| Git object signature |
| Transport authentication |
| Forge-side verification |
| Hosted CI |
| Release assets |
| Local proof |
| Installed runtime readback |

@callout level=note title="One claim, its own planes"
| A claim names exactly which planes were freshly verified; success in one never implies another.[](source:planes) Independent verification applies only where the asserted risk calls for it.[](source:independent) |

`ethos publish --observe-hosted` reads the hosted runs of the head on every CI peer, and that observation grants no authority.[](source:hosted-observe) Each peer's own CLI answers, and a run ETHOS cannot read is `unknown`, never a pass.[](source:hosted-runs)

## Why is local proof enough, and when is it not? {#p-decision}

The decision record weighed four ways to trust a proof.[](source:proof-alternatives)

| Approach                                           | What it would mean                                                    | Decision                |
| -------------------------------------------------- | --------------------------------------------------------------------- | ----------------------- |
| A signature by the same local user                 | That user could still alter both the evidence and its check.          | Rejected {bad:Rejected} |
| Hosted verification of every proof                 | A forge becomes an implicit authority, and offline work stops.        | Rejected {bad:Rejected} |
| A bundled verifier daemon and key                  | ETHOS would own operator infrastructure.                              | Rejected {bad:Rejected} |
| Local proof, and an independent verifier on demand | Exact local readiness now, stronger assurance when the risk needs it. | Chosen {good:Chosen}    |

All Attestations name their verifier boundary, and a local one is never relabeled as independent.[](source:proof-boundary)

## What does ETHOS hold every repository to? {#p-paradigm}

In October 2026, ETHOS governed thirteen repositories, and the carriers they share had drifted apart.[](source:paradigm-context)

```mermaid title="Variants of each shared carrier across 13 repositories on 2026-10-14, from DR-0012"
xychart-beta horizontal
  x-axis [".ethos/ file sets", "commit grammars", "decision-record names", "branch prefixes", ".config/ taxonomies", "front-matter syntaxes"]
  y-axis "variants" 0 --> 8
  bar "Variants found" [7, 5, 4, 3, 3, 2]
```

One paradigm now fixes only what every repository shares, and no repository can declare an exception.[](source:paradigm)

@facts
| Shared by every repository | Root entries, configuration by tool, bindings, commit, branch and release conventions, document metadata, formatters, toolchain verbs, orchestration, CI and names[](source:paradigm) |
| Kept by each repository | The domain model, the subjects, names and axes of its layout, and provider shape.[](source:structure-kept) This release does not yet enforce the structure rules of DR-0027.[](source:structure-code) |
| When a repository drifts | The gap blocks prove, land and publish, and prewrite refuses the path, unless its obligation only reports.[](source:paradigm-gap)[](source:reporting) When `ethos lane repair-paradigm` can write the repair, the paradigm report's next action is that repair's preview, `ethos lane repair-paradigm --json`.[](source:paradigm-next)[](source:paradigm-preview) A gap that needs judgment names its own repair.[](source:paradigm-next) |
| Blank lines | One owner decides the blank lines of each authored format. `ethos lane format` checks and repairs them, and `pre-commit` refuses a staged Markdown or canonical-text file that breaks its rule.[](source:blank-lines)[](source:staged-text) |
| Markdown lists | After Prettier, one list rule applies.[](source:blank-lines) An item whose blocks are separated by a blank line is followed by one, and every other item directly by the next.[](source:list-rule) |
| Text no formatter owns | INI and `.cfg` files, Vale vocabularies, `LICENSE`, `VERSION`, Git and editor dotfiles and the CI supply's `Dockerfile` keep the repository's canonical text.[](source:blank-lines) That text has no blank line at the start or the end, at most one in a row, and one final newline.[](source:blank-lines)[](source:text-layout) |
| Package markers | Each `__init__.py` opens with a docstring that states its package's purpose. Only its authors know that purpose, so the gap is report-only, and `pre-commit` admits a staged marker without a docstring.[](source:package-docstring)[](source:reporting)[](source:staged-text) |

## Which principles decide how ETHOS is built? {#p-principles}

Four authored verses constrain its design.[](source:root-constraint) They ask to preserve meaning with the smallest model, distinguish only what changes action, keep authority apart from views, and retire a mechanism once its obligation disappears.

@facts
| Keep persistence singular | Only Attestation persists; Commitment, Facts and the plan are compiled anew.[](source:axioms) |
| Bind propositions | An authorizing proposition names its subject, predicate, scope, plane, bindings, validity, verifier and evidence.[](source:axioms) |
| Fail closed | Unknown facts, ambiguous authority, stale bindings, contradictions and model gaps block what depends on them.[](source:axioms) |
| Project one way | A view may reduce presentation, but never create authority or hide an absence reason.[](source:axioms) |
| Promote the model | Preserve a conflict losslessly, promote the smallest boundary, recompile, verify, then retire the residue.[](source:axioms) |
| Use Git at effect time | Recheck the exact Git binding and apply effects by compare-and-swap.[](source:axioms) |
| Keep configuration singular | Each concern has one native owner, and declarations link to it.[](source:axioms) |
| Keep profiles isomorphic | Profiles choose carriers and proof depth, never the kernel.[](source:axioms) |

@callout level=note title="Three questions before anything new"
| ETHOS adds a carrier, schema, record or state only when all three answers are yes. Is the obligation missing from OpenSpec, Git and the kernel? Would deleting it make an invariant unprovable? Does it have one owner and an end?[](source:new-entity) |

## How did ETHOS get here? {#p-history}

ETHOS's changelog opens with 0.1.0-alpha.1 on 2026-06-30 and reaches 0.3.0-beta.3 on 2026-12-28.[](source:changelog-first)[](source:changelog-pinned) Twenty-four 0.2.0 releases and the three 0.3.0 beta releases along the way changed what ETHOS does for the repositories it governs; each pre-release is labelled by its name, and the stable 0.2.0 stands before the 0.3.0 betas.

@diagram timeline id=history source=history.timeline.json title="How ETHOS got here"

## What is delivered, and what is still open? {#p-maturity}

The kernel alone does not prove that the whole product promise is delivered.[](source:maturity-readme)

| Area                                          | State                           | What that means                                                                                                                                        |
| --------------------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kernel, lanes, proof, landing and publication | In use {good:In use}            | They govern ETHOS and the repositories that adopted it.[](source:isomorphic)[](source:paradigm-context)                                                |
| MCP for agents                                | Delivered {caution:Unqualified} | Real clients still need conformance runs: discovery, journeys, denials, cancellation, isolation, upgrade and uninstall.[](source:mcp-open)             |
| Windows                                       | Removed {caution:Unsupported}   | No release from this one on publishes a Windows archive or a Windows wheel; ETHOS runs only on macOS and Linux.[](source:windows)[](source:experience) |
| Independent verification                      | Optional {good:On demand}       | Selected by the asserted risk, never a default blocker.[](source:independent)                                                                          |
| The complete product route                    | Open {caution:P0 to P7}         | From current facts and quality to real-use benefit and interchangeable consumers.[](source:route)                                                      |
| Task-based acceptance                         | Target {caution:Open}           | A new human, an agent and an SDK client each inspect, adopt, prove, recover and uninstall without learning ETHOS internals.[](source:acceptance)       |

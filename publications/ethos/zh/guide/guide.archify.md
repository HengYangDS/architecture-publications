# ETHOS 怎样让人和 AI Agent 只凭证据改动仓库？ {#guide}

ETHOS 放行改动只看证据：OpenSpec 正式变更说明意图，当场观察到的事实说明现状，计划判定为 `pass` 才放行。[](source:kernel)[](source:product-kernel)客户端的声明、聊天记录和先前的成功，都不构成授权，因为每次改动都要重新核对。[](source:mcp-authority)[](source:non-authorizing)治理 ETHOS 自身和每个接入它的仓库，用的是同一个小内核。[](source:isomorphic)

- [它只负责一项判断](block:p-context)：一次改动能不能放行。Git、OpenSpec、CI 和你的其他工具，都仍按各自原生的方式工作。[](source:custom-code)[](source:native)
- [任何 Agent 都能接手一条通道](block:p-lane)，凭 Git、OpenSpec、当下的事实和存证就够了，不用旁人复述。[](source:recovery)[](source:resume)
- [每次改动都要经过编译和判定，当场放行，再用精确的 compare-and-swap 执行](block:p-plan)。[](source:invariants)
- [每种证据只证明自己那个层面](block:p-evidence)，所以本地核验不是防伪保证。[](source:planes)[](source:proof-boundary)

@answer scope="ETHOS v0.3.0-beta.3 · 提交 0c8543b · 它的源码和文档 · 核验耗时实测于 2026-11-19，所用版本为 v0.2.0-beta.10"
@meta locale=zh-CN style=editorial feedback_links=false
@source kernel title="内核" path="README.md" lines=98:105
@source native title="哪些保持原生" path="README.md" lines=24:27
@source visibility title="看得到不等于获得授权" path="README.md" lines=89:91
@source isomorphic title="同构治理" path="README.md" lines=31:36
@source status title="范围有限的读取入口" path="README.md" lines=54:56
@source maturity-readme title="内核与完整的承诺" path="README.md" lines=16:22
@source product-kernel title="信任内核" path="docs/governance/product-design-contract.md" lines=35:42
@source promise title="承诺" path="docs/governance/product-design-contract.md" lines=48:54
@source root-constraint title="根本约束" path="docs/governance/product-design-contract.md" lines=61:71
@source custom-code title="ETHOS 在哪里自己写代码" path="docs/governance/product-design-contract.md" lines=74:82
@source carrier title="OpenSpec：唯一的意图载体" path="docs/governance/product-design-contract.md" lines=199:208
@source continuation title="唯一的下一步" path="docs/governance/product-design-contract.md" lines=257:263
@source reconcile title="所有通道共用一个协调器" path="docs/governance/product-design-contract.md" lines=351:353
@source new-entity title="新增实体前的三个问题" path="docs/governance/product-design-contract.md" lines=398:409
@source surfaces title="公开入口" path="docs/governance/adoption-contract.md" lines=47:57
@source experience title="体验是内核的属性" path="docs/governance/adoption-contract.md" lines=59:71
@source planes title="证据层面" path="docs/governance/product-design-contract.md" lines=442:447
@source independent title="何时采用独立检验" path="docs/governance/product-design-contract.md" lines=447:452
@source non-authorizing title="只是输入，不构成授权" path="docs/governance/product-design-contract.md" lines=472:479
@source invariants title="不变量" path="docs/governance/product-design-contract.md" lines=521:538
@source axioms title="工程公理" path="system/axioms.md" lines=13:31
@source service title="唯一的应用服务" path="docs/plans/terminal-governance-product-design.md" lines=402:405
@source recovery title="从仓库证据恢复" path="docs/plans/terminal-governance-product-design.md" lines=420:422
@source resume title="另一个 Agent 接手" path="docs/plans/terminal-governance-product-design.md" lines=171:175
@source route title="余下的路线" path="docs/plans/terminal-governance-product-design.md" lines=156:160
@source acceptance title="按任务验收" path="docs/plans/terminal-governance-product-design.md" lines=424:428
@source mcp-authority title="标签和先前的检查都不授权" path="docs/architecture/mcp-server.md" lines=27:30
@source mcp-open title="MCP 符合性仍待鉴定" path="docs/architecture/mcp-server.md" lines=32:39
@source standards title="外部标准经适配器接入" path="docs/architecture/protocol-contracts.md" lines=17:21
@source state-home title="状态存放在哪里" path="docs/architecture/local-state.md" lines=18:26
@source runtime-home title="公共目录中的运行时和钩子" path="docs/architecture/local-state.md" lines=28:33
@source host-store title="主机存储" path="docs/architecture/local-state.md" lines=52:56
@source lease-fields title="租约的四个字段" path="docs/architecture/local-state.md" lines=143:150
@source adopt-writes title="接入写入什么" path="docs/architecture/adoption-profiles.md" lines=15:28
@source adopt-keeps title="保留原生配置" path="docs/architecture/adoption-profiles.md" lines=60:67
@source adopt-pin title="用发布版接入时固定版本" path="docs/architecture/adoption-profiles.md" lines=35:38
@source adopt-preview title="先预览，再应用" path="docs/architecture/adoption-profiles.md" lines=69:78
@source first-change title="写受版本管理的文件之前" path="docs/guides/quickstart.md" lines=118:125
@source plan-contract title="TransitionPlan 契约" path="docs/architecture/transition-plan.md" lines=38:49
@source plan-steps title="规划代数" path="docs/architecture/transition-plan.md" lines=23:31
@source authorization title="授权与预期的 HEAD" path="docs/architecture/runner-and-mutation.md" lines=21:24
@source write-boundary title="写入边界" path="docs/architecture/runner-and-mutation.md" lines=26:35
@source candidate-train title="候选分支" path="docs/architecture/runner-and-mutation.md" lines=37:42
@source stale title="候选分支基线过时" path="docs/architecture/runner-and-mutation.md" lines=42:45
@source coordination title="共用一个仓库的通道" path="docs/architecture/runner-and-mutation.md" lines=59:68
@source shared-proof title="所有工作区共用一份核验结果" path="docs/architecture/runner-and-mutation.md" lines=75:78
@source archive title="归档正式变更" path="docs/architecture/runner-and-mutation.md" lines=106:113
@source compensate title="补偿被拒的归档" path="docs/architecture/runner-and-mutation.md" lines=113:116
@source closeout title="已验收根目录的收尾" path="docs/architecture/runner-and-mutation.md" lines=138:140
@source retire title="让已落地的通道退役" path="docs/architecture/runner-and-mutation.md" lines=95:99
@source runtime title="唯一选定的运行时" path="docs/architecture/runner-and-mutation.md" lines=149:154
@source publish-preview title="平台发布预览" path="docs/architecture/runner-and-mutation.md" lines=206:209
@source publish title="发布到每个平台" path="docs/architecture/runner-and-mutation.md" lines=215:221
@source verdict title="判定只有三种取值" path="docs/architecture/runner-and-mutation.md" lines=242:247
@source proof-gates title="内置门禁与仓库自有门禁" path="docs/reference/command-plane.md" lines=403:407
@source load-limit title="先就绪，再看主机负载" path="docs/reference/command-plane.md" lines=436:436
@source standard-proof title="冻结头提交上的完整核验" path="docs/reference/command-plane.md" lines=409:412
@source blank-lines title="各种格式的空行" path="docs/reference/configuration.md" lines=197:213
@source gates-floor title="内置的核验门禁集" path="system/gates.toml" lines=5:7
@source preflight title="测试之前的就绪层" path="src/ethos/adapters/gates/runner.py" lines=334:366
@source ready-set title="数量有限且互相兼容的就绪集" path="src/ethos/adapters/gates/runner.py" lines=369:394
@source proof-boundary title="DR-0006：决定" path="docs/decisions/dr-0006-proof-trust-boundary.md" lines=34:44
@source proof-alternatives title="DR-0006：被否决的方案" path="docs/decisions/dr-0006-proof-trust-boundary.md" lines=46:53
@source paradigm-context title="DR-0012：发现的漂移" path="docs/decisions/dr-0012-repository-paradigm.md" lines=21:34
@source paradigm title="DR-0012：范式规定什么" path="docs/decisions/dr-0012-repository-paradigm.md" lines=45:61
@source paradigm-gap title="DR-0012：缺口阻止什么" path="docs/decisions/dr-0012-repository-paradigm.md" lines=72:72
@source paradigm-preview title="范式修复的预览命令" path="src/ethos/repository/paradigm/repair.py" lines=72:73
@source paradigm-next title="范式报告给出的下一步" path="src/ethos/repository/paradigm/repair.py" lines=146:151
@source list-rule title="Markdown 列表规则" path="src/ethos/repository/paradigm/markdown_spacing.py" lines=1:9
@source text-layout title="规范文本的版式" path="src/ethos/repository/paradigm/text_layout.py" lines=1:6
@source package-docstring title="包标记文件的文档字符串" path="src/ethos/repository/paradigm/packages.py" lines=1:5
@source commitment title="编译 Commitment" path="src/ethos/adapters/openspec/commitment.py" lines=44:56
@source commitment-class title="Commitment" path="src/ethos/contracts/semantic.py" lines=225:230
@source facts-class title="Facts" path="src/ethos/contracts/semantic.py" lines=426:435
@source attestation-class title="Attestation" path="src/ethos/contracts/semantic.py" lines=283:296
@source plan-class title="TransitionPlan" path="src/ethos/contracts/plan.py" lines=181:193
@source node-class title="PlanNode" path="src/ethos/contracts/plan.py" lines=46:54
@source plan-inputs title="PlanInputs" path="src/ethos/contracts/plan.py" lines=91:98
@source prewrite title="写前准入守卫" path="src/ethos/adapters/admission/prewrite.py" lines=100:124
@source lane title="开始一条工作通道" path="src/ethos/adapters/mutation/lane_lifecycle/start.py" lines=283:293
@source lane-status title="查看通道状态" path="src/ethos/application/lane/lifecycle.py" lines=44:46
@source worktree-record title="通道状态中的一个工作区" path="src/ethos/adapters/repo/status/workspace.py" lines=392:407
@source hook title="唯一的钩子入口" path="src/ethos/adapters/repo/hook/protocol.py" lines=48:107
@source staged-text title="pre-commit 放行的版式规则" path="src/ethos/adapters/repo/hook/staged_text.py" lines=1:7
@source proof title="一个 HEAD 的核验" path="src/ethos/adapters/mutation/proof.py" lines=416:431
@source landing title="落地到候选分支" path="src/ethos/adapters/mutation/landing.py" lines=58:71
@source push title="向一个平台精确推送" path="src/ethos/adapters/mutation/publication/execution.py" lines=43:54
@source hosted-observe title="观察托管运行" path="src/ethos/application/publication/hosted.py" lines=1:5
@source hosted-runs title="读取一个平台上的运行" path="src/ethos/adapters/mutation/publication/hosted_runs.py" lines=1:12
@source peers title="声明过的平台" path=".ethos/release.toml" lines=12:25
@source profile-declaration title="ETHOS 自己的治理配置" path=".ethos/profile.toml" lines=1:7
@source python-range title="支持的 Python 版本" path="pyproject.toml" lines=1:7
@source python-declared title="仓库自己声明的 Python 版本" path="src/ethos/contracts/paradigm/paradigm.toml" lines=778:790
@source python-bound title="版本声明只写一个下限" path="src/ethos/contracts/paradigm/declaration.py" lines=586:587
@source python-carrier title="载体自己设定的值" path="src/ethos/contracts/paradigm/declaration.py" lines=151:152
@source branch-roles title="分支角色" path="src/ethos/contracts/paradigm/paradigm.toml" lines=86:93
@source parameters title="单个文件的上限与门禁时限" path="src/ethos/contracts/paradigm/paradigm.toml" lines=128:167
@source reporting title="只报告的义务" path="src/ethos/contracts/paradigm/paradigm.toml" lines=10:20
@source changelog-first title="第一条记录：0.1.0-alpha.1" path="CHANGELOG.md" lines=4419:4425
@source changelog-pinned title="本作品锁定的 0.3.0-beta.3" path="CHANGELOG.md" lines=15:49
@source windows title="移除 Windows" path="CHANGELOG.md" lines=1197:1205
@source host-refusal title="拒绝不受支持的主机" path="src/ethos/adapters/host.py" lines=8:11
@source quiet-host title="主机空闲时省掉一轮等待" path="src/ethos/adapters/gates/proof_slot.py" lines=198:200
@source structure-kept title="DR-0027：各仓库自留的部分" path="docs/decisions/dr-0027-common-semantic-structure.md" lines=135:138
@source structure-code title="DR-0027：0.2.0 之前不写代码" path="docs/decisions/dr-0027-common-semantic-structure.md" lines=126:127

## 谁在使用 ETHOS，它又负责什么？ {#p-context}

人、AI Agent 和程序各走自己的入口，用的是同一套操作。[](source:surfaces)ETHOS 承诺的是含义不丢、不确定的地方能接着处理、结果可以恢复，不是多加一层治理。[](source:promise)

@diagram architecture id=context-map source=context.architecture.json title="谁在调用 ETHOS，它又作用于什么"

@steps id=context-steps
| step-ctx-agents | AI Agent | MCP 和技能返回的结果与 CLI、Python SDK 相同；给人看的视图和 JSON 视图，判定也相同。[](source:surfaces)[](source:experience) | context-map | ctx-agents |
| step-ctx-service | 应用服务 | 所有入口共用一个带类型的服务，入口只负责适配传输和呈现。[](source:service) | context-map | ctx-service |
| step-ctx-kernel | 信任内核 | ETHOS 只为一件事自己写代码：把意图和当下的事实编译成改动。这些改动经过放行，内容精确，还能留下存证。[](source:custom-code)[](source:product-kernel) | context-map | ctx-kernel |
| step-ctx-spec | OpenSpec | 意图、设计、规格和任务，受版本管理的载体只有正式变更一处，ETHOS 不另存一份。[](source:carrier) | context-map | ctx-spec |
| step-ctx-git | Git | 改动只以精确的 compare-and-swap 进入 Git。你的领域模型、CI 服务商、助手宿主和问题跟踪系统，仍然归你所有。[](source:invariants)[](source:native) | context-map | ctx-git |
| step-ctx-ci | CI 与代码托管平台 | 原生 CI 语法调用同样的核验能力，各个核验层面互不混同。[](source:surfaces) | context-map | ctx-ci |
| step-ctx-standards | 标准与工具 | SLSA、in-toto、Sigstore、Dagger、Temporal 等可以扩展执行或投影，但都取代不了内核。[](source:standards) | context-map | ctx-standards |

## 接入 ETHOS，会改动你仓库里的哪些东西？ {#p-footprint}

接入只写入一份很小的治理配置；原生 OpenSpec 配置只在缺失时才写入。[](source:adopt-writes)[](source:adopt-keeps)用发布版接入时，还会在 `.config/mise/config.toml` 里固定 ETHOS 的版本，只添加新行。[](source:adopt-pin)其余的东西，要么放在所有工作区共用的 Git 公共目录里，要么放在主机存储中。[](source:state-home)[](source:host-store)

@facts
| 平台 | 只支持 macOS 和 Linux。[](source:experience)`ethos` 命令、`python -m ethos.cli` 和 Git 钩子在读取仓库之前，都会拒绝其他主机。[](source:host-refusal)[](source:windows) |
| Python | `ethos` 包支持 Python 3.12 至 3.14。[](source:python-range)受治理的仓库自己声明 Python 版本：`requires-python` 里只写一个 `>=` 下限，Ruff 的 `target-version` 也由仓库设定。[](source:python-declared)[](source:python-bound)[](source:python-carrier) |
| 分支角色 | `main` 用于发布，`dev` 是已验收分支，`candidate/dev` 是候选分支；工作通道用 `work/` 前缀，提案用 `proposal/` 前缀[](source:branch-roles) |
| 单个文件的上限 | 每个代码文件 500 个有效行，每份文档 500 个非空行，最多放宽到 1,000[](source:parameters) |
| 门禁时限 | 门禁没有声明自己的时限时为 600 秒，最多 7,200 秒[](source:parameters) |

仓库可以收紧任何一项上限或时限；要放宽，就得写明理由，而且不能超过上界。[](source:parameters)ETHOS 自己的治理配置 `.ethos/profile.toml` 只有 7 行。[](source:profile-declaration)

@code id=profile-declaration source=profile-declaration language=toml

@diagram tree id=footprint-tree source=footprint.tree.json

@steps id=footprint-steps
| step-fp-profile | 治理配置 | `.ethos/profile.toml` 写明仓库和它的 OpenSpec 材料；已有的 OpenSpec 配置一个字节都不动。[](source:adopt-writes)[](source:adopt-keeps) | footprint-tree | fp-profile |
| step-fp-state | 状态数据库 | `ethos/state.sqlite` 存放租约，每份租约恰好四个字段：通道、持有者、代次和到期时间。[](source:lease-fields) | footprint-tree | fp-state |
| step-fp-runtime | 运行时与钩子 | 不可变的运行时和钩子启动器放在 `ethos/runtime` 下，每个链接工作区都会继承。[](source:runtime-home) | footprint-tree | fp-runtime |
| step-fp-attestations | 存证集 | `refs/ethos/attestations-set` 选定持久的存证；这里的其他状态都要重新观察，不能当作权威事实。[](source:state-home) | footprint-tree | fp-attestations |

- [ ] 在你的仓库里运行 `ethos status`，照它给出的唯一下一步去做。[](source:status)
- [ ] 先用 `ethos adopt --root <repo> --json` 预览，逐项审阅文件会有哪些改动。[](source:adopt-preview)
- [ ] 没有冲突之后，带上审阅过的 `--expect-plan-digest` 正式应用。[](source:adopt-preview)
- [ ] 开始一条通道；第一项正式变更要改的路径，编辑之前先通过准入。[](source:first-change)

## 一次改动会经历什么？ {#p-change}

每条命令都返回 `pass`、`block` 或 `unknown`，只有 `pass` 才允许它做改动。[](source:verdict)

@sequence id=change-flow title="一次改动：从通道到每个平台"
| actor seq-author | 作者 | external |
| actor seq-lane | 工作通道 | backend | source:write-boundary |
| actor seq-proof | 核验结果存储 | database | source:shared-proof |
| actor seq-candidate | 候选分支 | backend | source:candidate-train |
| actor seq-accepted | 已验收分支 | backend | source:closeout |
| actor seq-peers | GitLab 与 GitHub | cloud | source:peers |
| phase | 写入 |
| seq-author | seq-lane | 开始一条通道 |
| seq-author | seq-lane | 先过写前准入，再编辑 |
| seq-author | seq-lane | 经钩子提交 |
| seq-author | seq-lane | 归档正式变更 |
| phase | 核验 |
| seq-author | seq-proof | 核验归档后的头提交 | emphasis |
| phase | 落地 |
| seq-author | seq-candidate | 落地 |
| seq-author | seq-accepted | 收尾 | emphasis |
| phase | 发布 |
| seq-author | seq-peers | 发布到平台 |
| seq-peers | seq-author | 已应用、失败或待定 | return |

@steps id=change-steps
| step-start | 工作通道 | `ethos lane start` 从候选分支拉出自己的分支和工作区，并记下一份租约。每次写受版本管理的文件之前，`ethos lane prewrite` 都要精确放行这次要写的路径。[](source:write-boundary)[](source:candidate-train) | change-flow | seq-lane | | seq-author-to-seq-lane-1,seq-author-to-seq-lane-2 |
| step-commit | 提交 | 每个 Git 钩子都在选定的运行时下做一次准入，不用环境里的 `PATH`。[](source:hook)[](source:runtime) | change-flow | seq-lane | | seq-author-to-seq-lane-3 |
| step-prove | 核验结果存储 | `ethos lane archive-change` 归档正式变更，`ethos prove --full --execute` 在这个冻结的头提交上跑完所有门禁。核验结果留在 Git 公共目录里，每个工作区都从那里读取。[](source:archive)[](source:standard-proof)[](source:shared-proof) | change-flow | seq-proof | | seq-author-to-seq-lane-4,seq-author-to-seq-proof-1 |
| step-land | 候选分支 | `ethos land --apply` 需要授权、预期的 HEAD，还要这个头提交已通过核验。[](source:authorization)[](source:archive) | change-flow | seq-candidate | | seq-author-to-seq-candidate-1 |
| step-closeout | 已验收分支 | `ethos land --closeout` 先审计候选分支；只有候选分支的头提交确实跑过核验，才快进已验收分支。[](source:closeout) | change-flow | seq-accepted | | seq-author-to-seq-accepted-1 |
| step-publish | GitLab 与 GitHub | `ethos publish` 用精确的 `--force-with-lease` 逐个推送到每个平台。如果靠后的平台失败，存证里的结果会写明哪些平台已应用、失败或待定。[](source:publish) | change-flow | seq-peers | | seq-author-to-seq-peers-1,seq-peers-to-seq-author-1 |

## 一条通道怎样走完全程，出了问题又怎样恢复？ {#p-lane}

有了通道，人和 Agent 可以同时改动同一个仓库。看得到别的通道，不等于可以往里写；最后由快进式落地裁决。[](source:visibility)[](source:coordination)`ethos lane status --json` 报告通道拓扑和其他持有者的通道。[](source:lane-status)它的 `worktrees` 逐项列出各工作区：角色、是否被锁定、Git 能否清理，后两项各附 Git 给出的原因。[](source:worktree-record)

@diagram lifecycle id=lane-life source=lane.lifecycle.json title="工作通道：从开始到退役"

@steps id=lane-steps
| step-lane-start | 通道已开始 | `ethos lane start` 创建自己的分支和工作区，并记下租约。[](source:write-boundary) | lane-life | lane-started |
| step-lane-write | 写入中 | 只有租约持有者可以写入，而且要等写前准入放行了要写的路径。[](source:write-boundary)[](source:lease-fields) | lane-life | lane-writing |
| step-lane-proven | 头提交已核验 | 归档后的头提交只核验一次，落地要凭这次核验的结果。[](source:archive) | lane-life | lane-proven |
| step-lane-accepted | 头提交已验收 | 落地推进候选分支，收尾凭头提交的核验结果推进已验收分支。随后，`ethos lane retire landed` 移除这条没有未提交改动的通道。[](source:candidate-train)[](source:closeout)[](source:retire) | lane-life | lane-accepted |
| step-lane-stale | 基线过时 | 如果候选分支已经前进，`ethos lane refresh-base` 会把通道重放到它上面。[](source:stale) | lane-life | lane-stale |
| step-lane-refused | 核验未通过 | 补偿把归档精确退回到归档前的头提交；作者修复、提交，再归档一次。[](source:compensate) | lane-life | lane-refused |
| step-lane-unowned | 通道无主 | 租约失效后，Git 内容仍然保留。由唯一的协调器来继续、转移、重新获取、保留或吸收这条通道，或者让它退役。[](source:reconcile) | lane-life | lane-unowned |

## 一项改动能不能执行，由什么决定？ {#p-plan}

@diagram workflow id=plan-flow source=plan.workflow.json

@steps id=plan-steps
| step-inputs | 正式变更、事实、存证 | 计划只读显式的值，不读环境里的文件、时钟、网络或进程。[](source:plan-contract) | plan-flow | plan-inputs |
| step-compile | 编译计划 | 先解析权威依据和矛盾，再把检查、决策和改动排成一张无环图。[](source:plan-steps)[](source:plan-contract) | plan-flow | plan-compile |
| step-judge | 判定通过？ | 缺少事实、谓词未知或者存在矛盾，结果都是 `unknown` 或 `block`。[](source:plan-contract) | plan-flow | plan-judge |
| step-effect | 执行改动 | 每项改动都是一次 compare-and-swap，写明根目录、授权、前置条件和预期状态。[](source:plan-contract) | plan-flow | plan-effect |
| step-attest | 观察并留下存证 | 适配器观察结果，返回不可变的存证。[](source:plan-steps)[](source:plan-contract) | plan-flow | plan-attest |

每个结果还会给出唯一的下一步：继续、等待用户、受阻或完成。[](source:continuation)

## 一次转换要绑定哪些东西？ {#p-kernel}

输入相同，计划就逐字节相同，计划的名字就是它的摘要。[](source:plan-contract)

@diagram class id=kernel-map source=kernel.class.json title="一次转换绑定了什么"

@steps id=kernel-steps
| step-commitment | Commitment | 一项确定的 OpenSpec 正式变更的验收条件，每次重新编译，从不保存。[](source:commitment-class)[](source:kernel) | kernel-map | kernel-commitment |
| step-facts | Facts | 为这次转换观察到的仓库、头提交和树，不会作为权威事实保存下来。[](source:facts-class) | kernel-map | kernel-facts |
| step-plan-record | TransitionPlan | 绑定各项输入的摘要，并为自己的节点排序。[](source:plan-inputs)[](source:plan-class) | kernel-map | kernel-plan |
| step-node | PlanNode | 一项检查、决策或改动，连同它所依赖的节点。[](source:node-class) | kernel-map | kernel-node |
| step-attestation | 存证 | 记下判定和判定依据的摘要，本身不构成授权。[](source:attestation-class) | kernel-map | kernel-attestation |

## 一次改动由哪些组件承载？ {#p-parts}

每个箭头都从调用方指向它调用的组件。

@diagram architecture id=parts-map source=parts.architecture.json

@steps id=parts-steps
| step-intent | OpenSpec 意图 | 把正式变更的验收条件编译成 `Commitment`，不另立一套 Schema。[](source:commitment)[](source:carrier) | parts-map | part-intent |
| step-plan | TransitionPlan | 为一次确定的转换排好检查、决策和改动的顺序。[](source:plan-class) | parts-map | part-plan |
| step-prewrite | 写前准入 | 写受版本管理的文件时，只要是在受保护的根目录里，或者在自有通道之外，一律拒绝。[](source:prewrite)[](source:write-boundary) | parts-map | part-prewrite |
| step-lane | 工作通道 | 自有的一个分支和一个工作区，由租约指明谁可以写入。[](source:lane)[](source:write-boundary) | parts-map | part-lane |
| step-hooks | 钩子协议 | 每个原生 Git 钩子都在选定的运行时下做一次准入。[](source:hook)[](source:runtime) | parts-map | part-hooks |
| step-proof | 核验存证 | 绑定一个确定的 HEAD，每个工作区读取的都是同一份核验结果。[](source:proof)[](source:shared-proof) | parts-map | part-proof |
| step-landing | 落地与验收 | 先落地到候选分支，再由收尾把核验通过的头提交提升为已验收。[](source:landing)[](source:closeout) | parts-map | part-landing |
| step-publication | 平台发布 | 先预览两个平台，再用精确的 `--force-with-lease` 逐个推送；绝不声称两个平台一起前进。[](source:publish-preview)[](source:push)[](source:peers)[](source:publish) | parts-map | part-publication |

## 一次完整核验要跑什么，时间花在哪里？ {#p-proof}

ETHOS 为每个仓库内置的门禁，和仓库自己声明的门禁放在同一张图里运行。[](source:proof-gates)[](source:gates-floor)

@diagram waterfall id=proof-run source=proof.waterfall.json title="一次完整核验，逐个门禁"

@steps id=proof-steps
| step-proof-ready | 就绪门禁 | 既不是测试门禁、也不是打包门禁的，都先运行，在容量限度内并行；其中一个失败，核验就在等待之前结束。[](source:preflight)[](source:ready-set) | proof-run | proof-ready |
| step-proof-wait | 等待主机负载 | 核验随后等了 15 秒，直到连续两个 1 分钟负载样本都不超过上限。[](source:load-limit)从 0.2.0-beta.12 起，就绪门禁之前取的样本只要不超过上限、且取样后已过了至少一个采样间隔，就算作两个样本里的第一个。[](source:quiet-host)主机空闲、名额空着时，核验因此省掉这一轮等待。[](source:quiet-host) | proof-run | proof-wait |
| step-proof-tests | 测试与打包门禁 | 测试和打包最后运行；核验共用时 1052 秒，其中一个行为门禁就占了 901 秒。[](source:preflight) | proof-run | proof-tests |

## 每种证据证明什么？ {#p-evidence}

ETHOS 把证据分成八个层面，彼此独立。[](source:planes)

@list id=evidence-planes
| 作者身份 |
| Git 对象签名 |
| 传输认证 |
| 平台侧检验 |
| 托管 CI |
| 发布资产 |
| 本地核验 |
| 已安装运行时的回读 |

@callout level=note title="一项声明，写明检验过的层面"
| 一项声明要写明刚刚检验过哪些层面；一个层面成功，推不出另一个也成功。[](source:planes)只有声明的风险确实需要，才采用独立检验。[](source:independent) |

`ethos publish --observe-hosted` 读取头提交在每个带 CI 的平台上的托管运行，这种观察不构成授权。[](source:hosted-observe)回答出自各平台自己的 CLI；读不出的运行记为 `unknown`，绝不算通过。[](source:hosted-runs)

## 为什么本地核验就够了，什么时候又不够？ {#p-decision}

这份决策记录比较了信任核验结果的四种办法。[](source:proof-alternatives)

| 方案                           | 意味着什么                                             | 决定             |
| ------------------------------ | ------------------------------------------------------ | ---------------- |
| 由同一个本地用户签名           | 这个用户仍然可以把证据和对证据的检查一起改掉。         | 否决 {bad:否决}  |
| 每份核验结果都交给托管方检验   | 代码托管平台会变成隐性的权威依据，离线工作也会中断。   | 否决 {bad:否决}  |
| 内置检验守护进程和密钥         | ETHOS 就得自己掌管运维基础设施。                       | 否决 {bad:否决}  |
| 本地核验，按需加上独立检验程序 | 眼下精确证明本地已就绪；风险需要时，再取得更强的保证。 | 采用 {good:采用} |

每份存证都写明检验程序的边界，本地存证绝不会改标为独立存证。[](source:proof-boundary)

## ETHOS 要求每个仓库守住什么？ {#p-paradigm}

2026 年 10 月，ETHOS 治理着 13 个仓库，它们共有的载体已经各自漂移。[](source:paradigm-context)

```mermaid title="13 个仓库中每种共有载体的变体数（2026-10-14，取自 DR-0012）"
xychart-beta horizontal
  x-axis [".ethos/ 文件集", "提交信息格式", "决策记录命名", "分支前缀", ".config/ 分类体系", "front matter 语法"]
  y-axis "变体数" 0 --> 8
  bar "发现的变体" [7, 5, 4, 3, 3, 2]
```

如今一套范式只规定所有仓库共有的部分，任何仓库都不能声明例外。[](source:paradigm)

@facts
| 所有仓库共有 | 根目录条目、按工具分组的配置、绑定、提交、分支与发布约定、文档元数据、格式化工具、工具链动词、编排、CI 和命名[](source:paradigm) |
| 各仓库自留 | 领域模型，目录布局的主题、命名和划分维度，以及平台形态。[](source:structure-kept)本版尚未强制执行 DR-0027 的结构规则。[](source:structure-code) |
| 某个仓库漂移时 | 缺口会阻止 prove、land 和 publish，写前准入也会拒绝该路径；只报告的义务除外。[](source:paradigm-gap)[](source:reporting)如果 `ethos lane repair-paradigm` 写得出修复，范式报告的下一步就是这项修复的预览 `ethos lane repair-paradigm --json`。[](source:paradigm-next)[](source:paradigm-preview)需要判断的缺口仍给出自己的修复办法。[](source:paradigm-next) |
| 空行 | 每种格式的空行都由一个归属方决定。`ethos lane format` 检查并修复空行，`pre-commit` 拒绝暂存区里违反规则的 Markdown 文件和规范文本文件。[](source:blank-lines)[](source:staged-text) |
| Markdown 列表 | Prettier 之后再应用一条列表规则。[](source:blank-lines)条目里各块之间隔了空行的，条目后面空一行；其余条目后面直接接下一条。[](source:list-rule) |
| 没有格式化工具负责的文本 | INI 和 `.cfg` 文件、Vale 词表、`LICENSE`、`VERSION`、Git 与编辑器的点文件，还有 CI 工具镜像的 `Dockerfile`，都按仓库规范文本排版。[](source:blank-lines)规范文本开头和结尾没有空行，连续空行至多一行，末尾只有一个换行。[](source:blank-lines)[](source:text-layout) |
| 包标记文件 | 每个 `__init__.py` 都以文档字符串开头，写明这个包的用途。用途只有作者知道，所以这个缺口只报告、不自动修复；`pre-commit` 放行暂存区里没有文档字符串的标记文件。[](source:package-docstring)[](source:reporting)[](source:staged-text) |

## ETHOS 按哪些原则构建？ {#p-principles}

四行自撰的诗句约束着它的设计。[](source:root-constraint)它们要求：用最小模型保住含义，只在影响行动的地方做区分，让权威依据与视图分开，机制的义务一消失就让它退役。

@facts
| 只留一种持久记录 | 只有存证会持久保存；Commitment、Facts 和计划都重新编译。[](source:axioms) |
| 命题要绑定清楚 | 授权命题要写明主体、谓词、范围、层面、绑定、有效期、检验程序和证据。[](source:axioms) |
| 存疑即阻止 | 事实未知、权威依据不明、绑定过时、存在矛盾或模型有缺口，都会阻止依赖它们的一切。[](source:axioms) |
| 单向投影 | 视图可以精简呈现，但绝不能凭空造出权威依据，也不能隐藏缺失的原因。[](source:axioms) |
| 模型提升 | 无损保留冲突，提升最小的边界，重新编译、检验，再让残留退役。[](source:axioms) |
| 改动时以 Git 为准 | 重新核对精确的 Git 绑定，用 compare-and-swap 执行改动。[](source:axioms) |
| 配置只归一处 | 每项关注点只有一个原生归属方，声明都链接到它。[](source:axioms) |
| 治理配置同构 | 治理配置选择载体和核验深度，但决定不了内核。[](source:axioms) |

@callout level=note title="新增东西之前，先问三个问题"
| 三个问题的答案都是“是”，ETHOS 才新增载体、Schema、记录或状态。这项义务在 OpenSpec、Git 和内核里都不存在吗？删掉它，会让某个不变量无法证明吗？它有唯一的归属方和终点吗？[](source:new-entity) |

## ETHOS 怎样走到今天？ {#p-history}

变更日志从 2026 年 6 月 30 日的 0.1.0-alpha.1 写起，写到 12 月 28 日的 0.3.0-beta.3。[](source:changelog-first)[](source:changelog-pinned)其间有二十四个 0.2.0 版本和三个 0.3.0 预发布版本改变了 ETHOS 的做法，稳定的 0.2.0 排在 0.3.0 预发布版本之前。

@diagram timeline id=history source=history.timeline.json title="ETHOS 怎样走到今天"

## 哪些已经交付，哪些还没完成？ {#p-maturity}

单有内核，证明不了整个产品承诺已经兑现。[](source:maturity-readme)

| 领域                             | 状态                      | 含义                                                                                                                             |
| -------------------------------- | ------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 内核、通道、核验、落地和平台发布 | 在用 {good:在用}          | 它们治理着 ETHOS 和接入它的仓库。[](source:isomorphic)[](source:paradigm-context)                                                |
| 面向 Agent 的 MCP                | 已交付 {caution:未经鉴定} | 真实客户端仍需跑符合性测试：发现、使用流程、拒绝、取消、隔离、升级和卸载。[](source:mcp-open)                                    |
| Windows                          | 已移除 {caution:不再支持} | 从本版起，发布版不再提供 Windows 的归档包与 wheel；ETHOS 只在 macOS 和 Linux 上运行。[](source:windows)[](source:experience)     |
| 独立检验                         | 可选 {good:按需}          | 由声明的风险决定是否采用，绝不会默认阻止。[](source:independent)                                                                 |
| 完整的产品路线                   | 未完成 {caution:P0 至 P7} | 从当前事实和质量，到实际使用中的收益和可互换的使用方。[](source:route)                                                           |
| 按任务验收                       | 目标 {caution:未完成}     | 一位新用户、一个 Agent 和一个 SDK 客户端，各自都能查看、接入、核验、恢复和卸载，不必了解 ETHOS 的内部机制。[](source:acceptance) |

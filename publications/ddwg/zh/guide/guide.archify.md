# 数据部门工作指南怎样把读者引到一条规则？规则又怎样改动？ {#guide}

这份指南是一个文档仓库，成员和智能体不用安装任何软件就能读。[](source:readme-repo)一张任务地图把每个工作问题引到负责其规则的主题，这些规则写在八个主题里，章程居首。[](source:map-open)[](source:profile-sources)规则要改，只能走一项 OpenSpec 正式变更：已安装的 ETHOS 准入并核验它，各个代码托管平台才发布这个版本。[](source:gov-change)

- [每条规则只有一处管](block:p-topics)：导航、范例、决策记录和贡献指南都链接到它，不另写一遍。[](source:gd-owner)
- [章程约束每个主题](block:p-charter)：四条不能偏离的底线约束所有工作，形式由风险决定。[](source:charter-boundaries)[](source:charter-risk)
- [改动先准入，后写入](block:p-change)：先选定一项正式变更，拿到自己的工作通道，再让确切路径通过准入。[](source:agents-change)
- [检查通过不说明已被采用](block:p-open)：采用声明以证据为界，检查或路线能证明什么由它划定。[](source:map-maintain)

@answer scope="DDWG v11.6.0 · 提交 4fadfb5d · 文档、规格和配置"
@meta locale=zh-CN style=editorial feedback_links=false
@source readme-start title="从工作问题开始" path="README.md" lines=8:10
@source readme-repo title="文档仓库" path="README.md" lines=15:18
@source agents-scope title="智能体入口" path="AGENTS.md" lines=3:9
@source agents-change title="改动已跟踪的源文件之前" path="AGENTS.md" lines=6:9
@source agent-contributing title="改动的路线" path="AGENTS.md" lines=15:15
@source map-open title="每个工作问题对应一页" path="docs/README.md" lines=10:14
@source map-groups title="任务地图的路线" path="docs/README.md" lines=16:87
@source map-route title="顺着工作读下去" path="docs/README.md" lines=87:97
@source map-maintain title="维护本仓库" path="docs/README.md" lines=99:111
@source charter-purpose title="什么时候读章程" path="docs/governance/charter.md" lines=10:19
@source charter-words title="怎样读一条规则" path="docs/governance/charter.md" lines=34:42
@source charter-authority title="行动依据" path="docs/governance/charter.md" lines=78:94
@source charter-facts title="事实依据" path="docs/governance/charter.md" lines=96:105
@source charter-boundaries title="四条不能偏离的底线" path="docs/governance/charter.md" lines=113:130
@source charter-risk title="形式随风险而定" path="docs/governance/charter.md" lines=152:160
@source charter-review title="独立评审" path="docs/governance/charter.md" lines=162:167
@source charter-version title="指南的管理" path="docs/governance/charter.md" lines=212:220
@source decide-record title="记下选择和下一步行动" path="docs/governance/decide.md" lines=157:166
@source decide-act title="行动开始之后" path="docs/governance/decide.md" lines=180:182
@source deliver-loop title="工作循环" path="docs/governance/deliver.md" lines=77:90
@source deliver-states title="报告达到的状态" path="docs/governance/deliver.md" lines=92:110
@source deliver-urgent title="紧急情况与例外" path="docs/governance/deliver.md" lines=131:138
@source data-close title="完成说法交给执行与交付收尾" path="docs/governance/data.md" lines=93:98
@source communicate-next title="完成报告与尚未界定的问题" path="docs/governance/communicate.md" lines=211:213
@source agent-model title="智能体怎样执行" path="docs/governance/human-agent.md" lines=110:123
@source agent-uses title="由别人负责的决策" path="docs/governance/human-agent.md" lines=60:63
@source evolve-governance title="规则要改，仍走贡献指南" path="docs/governance/evolve.md" lines=77:79
@source records-register title="决策记录登记册" path="docs/decisions/README.md" lines=20:39
@source dr4-decision title="DR-0004：正式变更的生命周期" path="docs/decisions/dr-0004-official-lifecycle.md" lines=22:36
@source dr5-decision title="DR-0005：按已交付范围关闭" path="docs/decisions/dr-0005-change-closure-scope.md" lines=29:34
@source dr5-alternatives title="DR-0005：被否决的备选方案" path="docs/decisions/dr-0005-change-closure-scope.md" lines=36:44
@source gov-tasks title="任务怎样离开变更" path="openspec/config.yaml" lines=55:63
@source gov-links title="变更自身的相对链接" path="openspec/config.yaml" lines=27:29
@source dr7-decision title="DR-0007：主题就是规范文本" path="docs/decisions/dr-0007-topics-are-the-normative-text.md" lines=28:34
@source gov-change title="正式变更与 ETHOS 的职责" path="openspec/config.yaml" lines=3:6
@source gov-authority title="ETHOS 管什么" path="openspec/config.yaml" lines=4:5
@source gov-archive title="归档变更" path="docs/guides/land-and-publish.md" lines=95:106
@source gov-planes title="两个发布层面" path="docs/decisions/dr-0004-official-lifecycle.md" lines=44:46
@source gov-peers title="每个平台各自的证据" path="openspec/specs/publication/spec.md" lines=34:42
@source gov-version title="引用只认签名发布标签" path="openspec/specs/publication/spec.md" lines=81:89
@source gov-checks title="检查命令与门禁登记表" path="CONTRIBUTING.md" lines=90:109
@source gov-no-code title="仓库代码只承担没有已安装检查负责的职责" path="openspec/specs/verification/spec.md" lines=47:59
@source contrib-audience title="贡献指南写给谁" path="CONTRIBUTING.md" lines=3:8
@source contrib-owners title="每条说法只有一个负责人" path="CONTRIBUTING.md" lines=10:18
@source contrib-check title="检查跑什么" path="CONTRIBUTING.md" lines=90:96
@source contrib-spelling title="拼写增量" path="CONTRIBUTING.md" lines=94:96
@source contrib-supply title="准备好 ETHOS" path="CONTRIBUTING.md" lines=20:39
@source contrib-prepare title="准备版本" path="docs/guides/publish-a-release.md" lines=22:24
@source contrib-cadence title="何时切一个版本" path="docs/guides/publish-a-release.md" lines=10:14
@source contrib-prove title="核验、落地与发布" path="docs/guides/land-and-publish.md" lines=15:30
@source contrib-cut title="定版并打标签" path="docs/guides/publish-a-release.md" lines=27:46
@source contrib-publish title="创建发行版" path="docs/guides/publish-a-release.md" lines=47:56
@source contrib-verify title="核验已发布的版本" path="docs/guides/publish-a-release.md" lines=57:74
@source contrib-observe title="观察各平台的运行" path="docs/guides/land-and-publish.md" lines=59:77
@source contrib-retire title="退役 proposal ref" path="docs/guides/land-and-publish.md" lines=79:93
@source change-record title="一项变更的意图" path="CONTRIBUTING.md" lines=12:14
@source change-admission title="写入之前先准入" path="CONTRIBUTING.md" lines=43:47
@source specs-index title="承诺写在哪里" path="CONTRIBUTING.md" lines=12:13
@source gd-entry title="按任务查找指南" path="openspec/specs/guidance-discovery/spec.md" lines=3:7
@source gd-owner title="每条规范只归一处" path="openspec/specs/guidance-discovery/spec.md" lines=11:19
@source gd-install title="阅读无需安装" path="openspec/specs/guidance-discovery/spec.md" lines=118:125
@source verification-proof title="已安装的证明核验源文件" path="openspec/specs/verification/spec.md" lines=32:38
@source verification-isolation title="评审与受保护的 CI 相互隔离" path="openspec/specs/verification/spec.md" lines=10:16
@source verification-review title="评审读者的理解" path="openspec/specs/guidance-discovery/spec.md" lines=144:157
@source publication-identity title="版本号跟着对外表面走" path="openspec/specs/publication/spec.md" lines=11:17
@source publication-history title="已发布的历史只按记录在案的例外改写" path="openspec/specs/publication/spec.md" lines=92:100
@source profile-sources title="规范来源" path=".ethos/profile.toml" lines=5:14
@source release-peers title="发布声明" path=".ethos/release.toml" lines=1:22
@source mise-supply title="按锁文件安装的 ETHOS" path=".config/mise/config.toml" lines=3:8
@source gates-registry title="核验集合" path="system/gates.toml" lines=5:13
@source ci-projection title="生成的流水线" path=".config/checks/ci-projection/policy.toml" lines=1:16
@source ci-platform title="只在 ARM macOS 上运行 CI" path=".config/ci/verification.toml" lines=9:13
@source github-job title="GitHub 作业" path=".github/workflows/ci.yml" lines=36:43
@source security-report title="私下报告" path="SECURITY.md" lines=3:8
@source skill-readme title="可选的 Skill" path=".agents/skills/README.md" lines=3:5
@source version-file title="VERSION" path="VERSION" lines=1:1
@source changelog-intro title="更早的版本没有发布标签" path="CHANGELOG.md" lines=10:11
@source changelog-400 title="4.0.0 的发布" path="CHANGELOG.md" lines=1733:1770
@source changelog-1100 title="11.0.0 的发布" path="CHANGELOG.md" lines=382:421
@source changelog-1160 title="11.6.0 的发布" path="CHANGELOG.md" lines=15:34
@source changelog-1150 title="11.5.0 的发布" path="CHANGELOG.md" lines=36:49
@source changelog-1140 title="11.4.0 的发布" path="CHANGELOG.md" lines=51:79
@source changelog-1130 title="11.3.0 的发布" path="CHANGELOG.md" lines=80:218
@source changelog-1120 title="11.2.0 的发布" path="CHANGELOG.md" lines=220:289
@source changelog-1110 title="11.1.0 的发布" path="CHANGELOG.md" lines=291:380

## 谁读这份指南，从哪里开始？ {#p-readers}

成员和智能体读同一套页面，阅读不需要安装任何软件。[](source:readme-repo)[](source:gd-install)

@diagram architecture id=readers-map source=readers.architecture.json

@steps id=readers-steps
| step-rd-members | 成员和智能体 | 从工作问题开始；首页把读者引到任务地图，不再重复主题清单。[](source:readme-start)[](source:gd-entry) | readers-map | rd-members |
| step-rd-agents | 智能体入口 | 智能体运行 `ethos status`，按它报出的指引行事；改动已跟踪的源文件之前，先拿到确切路径的准入，路线读贡献指南。[](source:agents-scope)[](source:agents-change)[](source:agent-contributing) | readers-map | rd-agents |
| step-rd-map | 任务地图 | 每个工作问题都引到负责它的主题；紧急故障或越界事件排在最前。[](source:map-open) | readers-map | rd-map |
| step-rd-contributing | 贡献指南 | 收录维护者修改、检查或发布时用的命令，并链接其他各类说法唯一的负责人。[](source:contrib-audience)[](source:contrib-owners) | readers-map | rd-contributing |
| step-rd-skill | 部门工作技能包 | 另一个项目里的智能体可选；它不写规则，只引向那个项目所指版本的任务地图。[](source:skill-readme) | readers-map | rd-skill |
| step-rd-security | 安全 | 安全或隐私问题走私下报告，不发到公开的 issue 或合并请求。[](source:security-report) | readers-map | rd-security |

## 哪个主题负责哪类工作问题？ {#p-topics}

任务地图按工作类型给路线分组。读者只打开下一个决定需要的主题；依据、目标或关键事实不清时，就先停下。[](source:map-route)

@diagram tree id=topics-tree source=topics.tree.json

@steps id=topics-steps
| step-tp-urgent | 紧急故障或越界 | 直接转到“紧急情况与例外”，排在所有常规路线之前。[](source:map-open) | topics-tree | tp-urgent |
| step-tp-direction | 方向与决策 | 查清依据，定下风险级别，界定决策，或者诊断故障。[](source:map-groups) | topics-tree | tp-direction |
| step-tp-delivery | 数据与交付 | 证明数据资产适合用途，变更共享数据，或者对照完成条件为工作收尾。[](source:map-groups) | topics-tree | tp-delivery |
| step-tp-collab | 协作与改进 | 准备汇报，上报风险，委托智能体，辅导成员，评定一个周期或一次晋升，或者改进实践。[](source:map-groups) | topics-tree | tp-collab |
| step-tp-maintain | 维护本仓库 | 贡献指南引到改动本仓库的 OpenSpec 和 ETHOS 规则；现行规则解释不了的选择，记在决策记录里。改写过的历史映射表能查出 2026 年 12 月 28 日历史改写替换掉的编号。[](source:map-maintain) | topics-tree | tp-maintain |

ETHOS 治理配置也把这八个主题列为仓库的规范来源。[](source:profile-sources)

## 章程要求每个主题遵守什么？ {#p-charter}

要弄清谁可以决定、哪些事实可信、哪条边界必须守住，就读章程。[](source:charter-purpose)同样的规则字句约束成员和他们的智能体；风险决定工作采取什么形式，不决定职责存不存在。[](source:charter-words)[](source:charter-risk)

四条不能偏离的底线，是同事之间能够彼此信赖的前提。[](source:charter-boundaries)

@facts
| 说真话 | 不编造、不隐瞒、不挑着说；没把握的不说成有把握。[](source:charter-boundaries) |
| 守边界 | 对象、时间、能力、权限、数据、安全、合规和行动的界限都要守住。[](source:charter-boundaries) |
| 责任落到人 | 每项判断、决定、变更和验收，都有人负责。[](source:charter-boundaries) |
| 不虚报完成 | 没有对得上的当前证据，就不说完成、正确、可用或已采用。[](source:charter-boundaries) |

“必须”和“不得”不容偏离。“应当”和“不应”定下默认做法，说明理由才可偏离；“可以”留给负责人选择。[](source:charter-words)

| 级别      | 适用情形                                         | 最低要求                                                              |
| --------- | ------------------------------------------------ | --------------------------------------------------------------------- |
| L0 低风险 | 局部、可逆、没有对外承诺的工作                   | 一次讲清结论、依据和做法                                              |
| L1 标准   | 跨角色、要在几个方案间取舍或有重大不确定性的工作 | 在现有记录里写清问题、方案、做法和验收                                |
| L2 高风险 | 涉及生产、资金、敏感数据、覆盖写入或不可逆操作   | 书面决定、授权、回滚、独立评审，最后由人验收[](source:charter-review) |

@callout level=note title="两种依据"
| 行动依据回答谁可以决定，事实依据回答靠什么认定一件事是真的。有了一种依据，不等于有了另一种；任何智能体、工具或文件，都不能给自己授予权限。[](source:charter-authority)[](source:charter-facts) |

## 各主题之间怎样交接工作？ {#p-handoffs}

每个主题管自己的规则，下一项职责归谁，就链接到谁。[](source:map-open)

@diagram architecture id=handoffs-map source=handoffs.architecture.json

@steps id=handoffs-steps
| step-ho-agent | 人与人工智能的协作 | 智能体先搭一个刚好够用的模型，写入之前再核对执行的前提条件。[](source:agent-model) | handoffs-map | ho-agent |
| step-ho-uses | 数据质量与采用 | 专业决策和用途决策归它负责，委托出去的工作定不了这些；数据方面的完成说法，交给执行与交付收尾。[](source:agent-uses)[](source:data-close) | handoffs-map | ho-data |
| step-ho-decide | 分析与决策 | 选择按决策文档的顺序记录；行动一开始，执行与交付就接手。[](source:decide-record)[](source:decide-act) | handoffs-map | ho-decide |
| step-ho-deliver | 执行与交付 | “完成”归它负责：决策开始执行后，以及写每份完成报告时，都要按它的完成条件、证据边界和工作状态的叫法来。[](source:decide-act)[](source:communicate-next)[](source:deliver-states) | handoffs-map | ho-deliver |
| step-ho-evolve | 实践与演进 | 紧急路线归它管，紧急遏制就走这条路线；规则要改，仍走贡献指南。[](source:deliver-urgent)[](source:evolve-governance) | handoffs-map | ho-evolve |

工作循环依次是界定、分析、决定、执行、核验和总结。这些动作指引工作，可以合并或回头再做，但适用的职责一项都不能丢。[](source:deliver-loop)

## 哪些规格写明了指南必须做到什么？ {#p-specs}

OpenSpec 工作空间里的三份能力规格，保存这个仓库对读者、引用它的项目和维护者的承诺；成员和智能体的一项工作职责，只写在它所属的主题里。[](source:specs-index)[](source:dr7-decision)

| 能力     | 关注点           | 约束什么                                                                                                                                                        |
| -------- | ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 指南查找 | 找到合适的指南   | 每项义务只有一个可编辑的负责人，两个入口，任务地图，以及一个只负责转引的 Skill[](source:gd-entry)[](source:gd-owner)                                            |
| 核验     | 拿出检查过的结果 | 已安装 ETHOS 的全套核验，治理配置自身不设门禁，评审与受保护的 CI 相互隔离[](source:verification-proof)[](source:verification-isolation)                         |
| 发布     | 发布或撤下资产   | 对外表面、按记录决定改写的发布历史、每个平台各自的发布证据，以及按签名标签引用[](source:publication-identity)[](source:publication-history)[](source:gov-peers) |

规格不增加任何对主题的权限，也不证明已被采用。[](source:dr7-decision)检查确认的是源文件的属性，含义仍要由读者评审。[](source:verification-review)

## 一项改动怎样提出、检查和准入？ {#p-change}

已安装的 ETHOS 负责改动归属、工作通道租约、准入、核验、验收和发布。它按当前的源文件行事，不凭记下来的旧结果。[](source:gov-authority)

@sequence id=change-flow title="一项改动：从提案到发布"
| actor ch-maintainer | 维护者 | external |
| actor ch-change | 正式变更 | backend | source:change-record |
| actor ch-runtime | 已安装的 ETHOS | security | source:change-admission |
| actor ch-forge | 所选平台 | cloud | source:gov-peers |
| phase | 提出 |
| ch-maintainer | ch-change | 提案、设计、增量、任务 |
| ch-maintainer | ch-runtime | status，再拿到自己的工作通道 |
| phase | 写入 |
| ch-maintainer | ch-runtime | 对确切路径做写前准入 |
| ch-runtime | ch-maintainer | 通过 | return |
| ch-maintainer | ch-runtime | 签名提交，经过钩子 |
| phase | 核验并验收 |
| ch-maintainer | ch-runtime | 核验确切 HEAD 的提交 | emphasis |
| ch-runtime | ch-maintainer | 通过、阻断或未知 | return |
| ch-maintainer | ch-runtime | 验收进入 dev |
| phase | 收尾 |
| ch-maintainer | ch-change | 归档为一次新提交 |
| ch-maintainer | ch-runtime | 核验归档提交 |
| ch-maintainer | ch-forge | 发布到这个平台 |

@steps id=change-steps
| step-ch-change | 正式变更 | 承载提案、设计、规格增量和任务进度；方法包或决策记录取代不了它。[](source:change-record)[](source:dr4-decision) | change-flow | ch-change |
| step-ch-runtime | 已安装的 ETHOS | 就在写入之前，对确切路径做准入；每次提交和推送，由它的 Git 钩子准入。[](source:agents-change)[](source:change-admission) | change-flow | ch-runtime |
| step-ch-prove | 已安装的 ETHOS | 核验时在确切 HEAD 上运行全套检查；遇到拒绝，决不用直接推送绕过。[](source:contrib-prove) | change-flow | ch-runtime |
| step-ch-archive | 正式变更 | 验收进入 dev，交付并没有结束；归档提交还要有自己的签名、核验和发布。[](source:gov-archive) | change-flow | ch-change |
| step-ch-forge | 所选平台 | 每个平台各自发布，发布后各自核验；一个平台的结果，证明不了另一个平台的任何事。[](source:gov-peers) | change-flow | ch-forge |

变更自身的相对链接在归档前从 `openspec/changes/<id>/` 解析，归档后从深一层的目录解析。要指向仓库根目录就写 `../../../`，归档时由流程改写层级。[](source:gov-links) 每一步的证据从一开始就写进主检出的 `build/evidence/<Change>/`，只要该变更还是当前证据的负责人，这些证据就留在那里。[](source:contrib-prove)

## 各项检查读什么？ {#p-checks}

仓库没有自己的软件包、测试或检查命令；每项检查都由已安装的 ETHOS 运行。[](source:contrib-check)[](source:gov-no-code)

| 检查                        | 原生输入                                     |
| --------------------------- | -------------------------------------------- |
| Markdown、JSON 和 YAML 格式 | 已安装的 ETHOS，用它自带的 Prettier 配置     |
| TOML 格式                   | 已安装的 ETHOS，用它自带的 Taplo 配置        |
| 行文与部门术语              | Vale，外加仓库自己的拼写增量                 |
| 本地链接和锚点              | 已安装的 ETHOS 自带的链接检查                |
| 外部链接                    | 声明的 `external-links` 门，每次发布运行一次 |
| ETHOS 安装                  | Mise 配置及其锁文件                          |
| 生成的 CI                   | 核验参数和 Runner 声明                       |

门禁登记表写明哪些检查由全套核验运行、哪些等发布时再跑，贡献指南把 `mise run check` 写成唯一的命令。[](source:gates-registry)[](source:gov-checks)Mise 安装锁文件固定的那一个 ETHOS 版本，这个版本自带 Node、格式化工具，以及行文和链接工具。[](source:mise-supply)[](source:contrib-supply)通用模型依据核验参数生成两个平台的流水线，每个托管作业都运行同样的全套核验。[](source:ci-projection)[](source:github-job)

变更移动锁定的 ETHOS 版本时，要在车道上运行 `ethos status --json`，并把它点名的范式缺口记进变更。它还要运行一次外部链接核验，修好每一个范式缺口，并检查 `skills` 门禁的暂留条件。[](source:gov-checks)

两个平台的 CI 都只在 ARM macOS 上运行。[](source:ci-platform)

## 一个版本怎样在两个平台上发布？ {#p-release}

`VERSION` 记着唯一的发布标识，章程也链接到它；发布的确切内容，只有签名标签能认定。[](source:gov-version)[](source:charter-version)[](source:version-file) 部门负责人提出时，或引用这些指南的项目需要只有签名发布标签才能承载的变动时，就切一个版本。两版之间，变更直接落在 `dev` 上。[](source:contrib-cadence)

@workflow id=release-flow title="一个版本，发布到选定的平台"
| rl-prepare | 准备版本 | backend |
| rl-prove | 核验并验收 | security |
| rl-cut | 定版并打标签 | backend |
| rl-publish | 创建发行版 | external |
| rl-verify | 核验已发布的版本 | backend |
| rl-prepare > rl-prove | |
| rl-prove > rl-cut | 已验收 |
| rl-cut > rl-publish | 签名标签 | emphasis |
| rl-publish > rl-verify | |

@steps id=release-steps
| step-rl-prepare | 准备版本 | 在正式变更里更新 `VERSION`，说明写在 Unreleased 一节，定版之前不写日期。[](source:contrib-prepare) | release-flow | rl-prepare |
| step-rl-prove | 核验并验收 | 核验确切的提交并落地；每项已声明义务都有证据，才能归档。[](source:contrib-prove)[](source:gov-archive) | release-flow | rl-prove |
| step-rl-cut | 定版并打标签 | 给这一节写上日期，再核验一次；所选平台的源文件作业通过后，用 `ethos land --release` 为带签名的标签签名。GitHub 的受保护分支要等所需检查通过才接受推送，所以在这个平台上还没有运行记录的提交，要先发布 proposal ref。[](source:contrib-cut) | release-flow | rl-cut |
| step-rl-publish | 创建发行版 | 发布说明以一行 `History:` 链接版本对比开头，发行版写明标题，也不附带下载文件。[](source:contrib-publish) | release-flow | rl-publish |
| step-rl-verify | 核验已发布的版本 | 核对这个标签在该平台上的 Git 引用、发行版和源文件作业；另一个平台的交付先不结，等它自己的检查通过。[](source:contrib-verify) | release-flow | rl-verify |

@facts
| GitLab | 本组织的发布层面[](source:gov-planes) |
| GitHub | 独立的仓库与 CI/CD 层面[](source:gov-planes) |
| 按平台 | 发布验收靠该平台自己的证据，不是两个平台之间的事务[](source:gov-peers) |
| 已声明 | 发布声明绑定两个平台，以及已验收内容的快进镜像[](source:release-peers) |
| 无人接单的运行 | 没有托管运行器接单的 GitHub 运行读作 `unacquired`，缺口是 `hosted_run_unacquired`，属于未定状态，重跑一次即可。[](source:contrib-observe) |
| 按平台退役 | 预览一直读不到的平台，用 `ethos publish --retire --peer PEER` 单独退役；它的失败只挡住自己这一个 ref。[](source:contrib-retire) |

## 为什么只走一项正式变更？它什么时候关闭？ {#p-decisions}

决策记录保存长期的选择和被否决的备选方案，不记任务、命令或日志。[](source:records-register)DR-0004 和 DR-0005 定下改动由什么承载、什么时候关闭；DR-0007 定下哪种文字陈述工作职责。[](source:dr4-decision)[](source:dr5-decision)[](source:dr7-decision)

| 决策                        | 选定                                                                       | 否决                                                            |
| --------------------------- | -------------------------------------------------------------------------- | --------------------------------------------------------------- |
| DR-0004：正式变更的生命周期 | 意图写在一项 OpenSpec 正式变更里，工作通道、核验和发布归 ETHOS {good:选定} | 自建的生命周期、把方法包当作正式变更、只做镜像的平台 {bad:否决} |
| DR-0005：关闭范围           | 按已交付的任务关闭正式变更；其余任务注明理由后撤出 {good:选定}             | 等所有环境就绪，或者勾选未完成的任务 {bad:否决}                 |
| DR-0007：规范文本           | 工作职责只写在它所属的主题里 {good:选定}                                   | 两份文字并存，或者再立一条判定谁优先的规则 {bad:否决}           |

离开的任务去掉复选框，但保留所在行、编号和层级，并注明离开的原因；进度只算留下的任务。[](source:gov-tasks)[](source:dr5-alternatives)

## 这套指南怎样走到今天？ {#p-history}

正式的版本号从 v4.0.0 开始，这一版于 2026 年 9 月 26 日发布；此前各分支版本都没有打发布标签。[](source:changelog-intro)[](source:changelog-400)时间线从中挑出二十五个版本，都改变了成员、智能体或维护者读到的内容。最新的版本 v11.6.0 于 2027 年 1 月 1 日发布，也是其中最后一个。[](source:changelog-1160)

@diagram timeline id=history source=history.timeline.json title="这套指南怎样走到今天"

## 哪些已有定论，哪些仍待解决？ {#p-open}

源文件自己写明了尚未解决的事项，以及检查的局限。

| 方面           | 状态                        | 含义                                                                                                          |
| -------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 读者路线       | 必需 {good:编辑评审}        | 必须用有代表性的成员任务和智能体任务走一遍路线；这项评审不等于采用。[](source:verification-review)            |
| 未选的发布平台 | 待定 {caution:它自己的证据} | 它那边的断链仍留在变更里待处理；发布验收只靠所选平台。[](source:gov-peers)[](source:contrib-verify)           |
| 拼写           | 临时 {caution:拼写增量}     | 在共享拼写检查适合这套语料之前，仓库保留一份拼写增量。[](source:contrib-spelling)                             |
| 团队使用       | 未证实 {caution:源文件之外} | 检查、核验和发布都不能说明成员在使用这份指南；采用声明以证据为界，划定它们能证明什么。[](source:map-maintain) |

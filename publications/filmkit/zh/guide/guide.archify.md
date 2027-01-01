# Film Kit 怎样从受版本管理的源文件重建带旁白的影片？ {#guide}

Film Kit 从影片自己的仓库重建各个语言版，影片声明的每种语言各一个。[](source:readme-what)先用本地语音合成模型朗读每份脚本，再为每个语言版拼接音轨、加字幕、渲染画面并打包。[](source:docs-build)每一步都记下所读内容的 SHA-256。记录绑定的字节一旦对不上，后面的步骤就拒绝它。[](source:candidate-inputs)[](source:render-gate)

- [引擎不存放任何影片的内容](block:p-context)：脚本、配音设定、页面和画面合成都留在影片仓库里。[](source:readme-engine)[](source:readme-layout)
- [任何语音模型加载之前，先检查源文件](block:p-words)；检查一次列出全部问题。[](source:check-doc)[](source:narrate-gate)
- [录音只有自然收尾才能进入音轨](block:p-takes)，除非影片为它的衔接声明了尾音淡出。[](source:abrupt)
- [画面只有通过门禁才会渲染](block:p-picture)，而且门禁针对的必须是当前的画面合成、时间线、样式表、字体和引擎版本。[](source:render-gate)

@answer scope="Film Kit v0.61.0 · 提交 8fc274a · 源码及项目自带文档"
@meta locale=zh-CN style=editorial feedback_links=false
@source readme-what title="Film Kit 做什么" path="README.md" lines=3:3
@source spec-rate title="帧率" path="src/filmkit/film.py" lines=50:51
@source withdrawn-fps title="脚本不声明帧率" path="src/filmkit/withdrawn.py" lines=170:175
@source withdrawn-uncaptioned title="无字幕画面从自己的那份组装绘制" path="src/filmkit/withdrawn.py" lines=305:305
@source spec-sound title="采样率与节目响度" path="src/filmkit/specification.py" lines=10:21
@source sample-declaration title="样例影片的声明" path="examples/sample-film/content/film.toml" lines=6:29
@source changelog-010 title="0.1.0 的发布" path="CHANGELOG.md" lines=1759:1763
@source changelog-019 title="0.19.0 的改动" path="CHANGELOG.md" lines=1472:1487
@source changelog-020 title="0.20.0 的改动" path="CHANGELOG.md" lines=1455:1471
@source changelog-0211 title="0.21.1 的改动" path="CHANGELOG.md" lines=1424:1430
@source changelog-0212 title="0.21.2 的发布" path="CHANGELOG.md" lines=1418:1422
@source changelog-0213 title="0.21.3 的发布" path="CHANGELOG.md" lines=1405:1416
@source changelog-0220 title="0.22.0 的改动" path="CHANGELOG.md" lines=1383:1403
@source changelog-0221 title="0.22.1 的发布" path="CHANGELOG.md" lines=1358:1381
@source changelog-0222 title="0.22.2 的修复" path="CHANGELOG.md" lines=1350:1356
@source changelog-0223 title="0.22.3 的新增" path="CHANGELOG.md" lines=1344:1348
@source changelog-0230 title="0.23.0 的改动" path="CHANGELOG.md" lines=1292:1342
@source changelog-0231 title="0.23.1 的发布" path="CHANGELOG.md" lines=1284:1290
@source changelog-0240 title="0.24.0 的改动" path="CHANGELOG.md" lines=1251:1282
@source changelog-0250 title="0.25.0 的改动" path="CHANGELOG.md" lines=1220:1243
@source changelog-0260 title="0.26.0 的改动" path="CHANGELOG.md" lines=1198:1218
@source changelog-0261 title="0.26.1 的发布" path="CHANGELOG.md" lines=1191:1196
@source changelog-0270 title="0.27.0 的改动" path="CHANGELOG.md" lines=1169:1189
@source changelog-0280 title="0.28.0 的改动" path="CHANGELOG.md" lines=1156:1167
@source changelog-0290 title="0.29.0 的改动" path="CHANGELOG.md" lines=1137:1154
@source changelog-0300 title="0.30.0 的改动" path="CHANGELOG.md" lines=1122:1135
@source changelog-0310 title="0.31.0 的改动" path="CHANGELOG.md" lines=1096:1120
@source changelog-0320 title="0.32.0 的改动" path="CHANGELOG.md" lines=1081:1094
@source changelog-0330 title="0.33.0 的改动" path="CHANGELOG.md" lines=1064:1079
@source changelog-0340 title="0.34.0 的改动" path="CHANGELOG.md" lines=1034:1062
@source changelog-0341 title="0.34.1 的发布" path="CHANGELOG.md" lines=1019:1032
@source changelog-0342 title="0.34.2 的发布" path="CHANGELOG.md" lines=1013:1017
@source changelog-0350 title="0.35.0 的改动" path="CHANGELOG.md" lines=1001:1011
@source changelog-0360 title="0.36.0 的改动" path="CHANGELOG.md" lines=993:999
@source changelog-0370 title="0.37.0 的改动" path="CHANGELOG.md" lines=964:991
@source changelog-0371 title="0.37.1 的修复" path="CHANGELOG.md" lines=958:962
@source changelog-0380 title="0.38.0 的改动" path="CHANGELOG.md" lines=938:956
@source changelog-0390 title="0.39.0 的改动" path="CHANGELOG.md" lines=899:936
@source changelog-0400 title="0.40.0 的改动" path="CHANGELOG.md" lines=876:897
@source changelog-0410 title="0.41.0 的改动" path="CHANGELOG.md" lines=840:874
@source changelog-0420 title="0.42.0 的改动" path="CHANGELOG.md" lines=818:838
@source changelog-0430 title="0.43.0 的改动" path="CHANGELOG.md" lines=810:816
@source changelog-0440 title="0.44.0 的改动" path="CHANGELOG.md" lines=796:808
@source changelog-0441 title="0.44.1 的修复" path="CHANGELOG.md" lines=776:794
@source changelog-0442 title="0.44.2 的供应链更新" path="CHANGELOG.md" lines=765:774
@source changelog-0450 title="0.45.0 的改动" path="CHANGELOG.md" lines=725:763
@source changelog-0460 title="0.46.0 的改动" path="CHANGELOG.md" lines=712:723
@source changelog-0470 title="0.47.0 的改动" path="CHANGELOG.md" lines=642:710
@source changelog-0471 title="0.47.1 的修复" path="CHANGELOG.md" lines=625:640
@source changelog-0480 title="0.48.0 的改动" path="CHANGELOG.md" lines=508:623
@source changelog-0490 title="0.49.0 的改动" path="CHANGELOG.md" lines=342:506
@source changelog-0491 title="0.49.1 的修复" path="CHANGELOG.md" lines=327:340
@source changelog-0500 title="0.50.0 的改动" path="CHANGELOG.md" lines=310:325
@source changelog-0510 title="0.51.0 的改动" path="CHANGELOG.md" lines=282:308
@source changelog-0520 title="0.52.0 的改动" path="CHANGELOG.md" lines=265:280
@source changelog-0521 title="0.52.1 的修复" path="CHANGELOG.md" lines=255:263
@source changelog-0530 title="0.53.0 的改动" path="CHANGELOG.md" lines=205:253
@source changelog-0540 title="0.54.0 的改动" path="CHANGELOG.md" lines=162:179
@source changelog-0550 title="0.55.0 的改动" path="CHANGELOG.md" lines=137:160
@source changelog-0551 title="0.55.1 的修复" path="CHANGELOG.md" lines=124:135
@source changelog-0560 title="0.56.0 的改动" path="CHANGELOG.md" lines=107:122
@source changelog-0570 title="0.57.0 的改动" path="CHANGELOG.md" lines=81:105
@source changelog-0580 title="0.58.0 的改动" path="CHANGELOG.md" lines=69:79
@source changelog-0610 title="0.61.0 的改动" path="CHANGELOG.md" lines=7:26
@source changelog-0600 title="0.60.0 的改动" path="CHANGELOG.md" lines=28:41
@source changelog-0590 title="0.59.0 的改动" path="CHANGELOG.md" lines=43:67
@source changelog-050 title="0.5.0 关于收尾的说明" path="CHANGELOG.md" lines=1699:1699
@source readme-engine title="引擎不带任何影片的内容" path="README.md" lines=3:3
@source readme-requirements title="准备主机" path="docs/install.md" lines=15:18
@source readme-layout title="影片的目录结构" path="docs/film-layout.md" lines=11:30
@source readme-levels title="响度匹配的容差" path="src/filmkit/soundtrack/policy.py" lines=204:206
@source readme-metrics title="用影片的字体测量文字" path="src/filmkit/picture/frame-audit/typography/index.mjs" lines=7:10
@source readme-balance title="每一帧的平衡" path="src/filmkit/picture/rules/balance.mjs" lines=78:89
@source readme-install title="在影片中安装引擎" path="docs/install.md" lines=22:34
@source readme-commands title="子命令" path="docs/verbs.md" lines=11:28
@source verbs-targets title="构建目标" path="docs/verbs.md" lines=76:76
@source docs-build title="构建影片" path="docs/build-a-film.md" lines=13:13
@source docs-supply-first title="先下载安装" path="docs/build-a-film.md" lines=17:17
@source readme-dev title="开发" path="CONTRIBUTING.md" lines=53:55
@source agents-contract title="引擎契约" path="AGENTS.md" lines=13:20
@source changelog-pin title="影片保留原有的锁定版本" path="CHANGELOG.md" lines=1659:1659
@source film-root title="查找影片" path="src/filmkit/repository.py" lines=53:75
@source film-load title="检查声明" path="src/filmkit/film.py" lines=710:721
@source languages-doc title="每种语言一份声明" path="src/filmkit/languages/en.toml" lines=1:3
@source film-languages title="影片自带的语言声明" path="src/filmkit/places.py" lines=72:73
@source chapter-hold title="章节卡片停留多久" path="src/filmkit/film_picture.py" lines=278:281
@source film-editions title="影片的语言版" path="src/filmkit/film.py" lines=546:550
@source edition-places title="语言版写到哪里" path="src/filmkit/production.py" lines=249:267
@source cli-doc title="各个子命令" path="src/filmkit/graph/cli.py" lines=1:93
@source build-doc title="按运行记录构建" path="src/filmkit/graph/build.py" lines=1:51
@source plan-doc title="节点的状态" path="src/filmkit/graph/plan.py" lines=1:27
@source plan-holds title="源文件检查拦住什么" path="src/filmkit/graph/plan.py" lines=391:415
@source records-doc title="运行记录" path="src/filmkit/graph/records.py" lines=1:22
@source runs-doc title="运行的测量与记录" path="src/filmkit/graph/runs.py" lines=1:39
@source verify-doc title="filmkit verify" path="src/filmkit/graph/verify.py" lines=1:15
@source places-doc title="以输入命名的文件夹" path="src/filmkit/graph/places.py" lines=1:8
@source browser-pin title="运行记录锁定的浏览器构建版本" path="src/filmkit/graph/runs.py" lines=284:309
@source renditions title="四部交付成片" path="src/filmkit/production.py" lines=124:136
@source program-level title="统一的节目响度" path="src/filmkit/specification.py" lines=19:21
@source narrate-gate title="旁白等待源文件检查" path="src/filmkit/narration/narrate.py" lines=8:13
@source text-review-doc title="文本评审记录" path="src/filmkit/review/text_review.py" lines=1:10
@source narrate-steps title="语音合成、对齐、转写" path="src/filmkit/narration/narrate.py" lines=85:140
@source check-doc title="源文件检查" path="src/filmkit/check.py" lines=1:76
@source concepts-doc title="概念检查" path="src/filmkit/concepts.py" lines=1:21
@source register-doc title="在某处保留的用法" path="src/filmkit/film.py" lines=451:456
@source readings-doc title="读音检查" path="src/filmkit/narration/readings.py" lines=1:74
@source watch-list title="关注列表里的汉字" path="src/filmkit/languages/zh.toml" lines=55:68
@source references-doc title="参考录音与配音设定绑定" path="src/filmkit/narration/references.py" lines=1:22
@source anchors-doc title="锚点" path="src/filmkit/narration/anchors.py" lines=1:43
@source anchor-reads-doc title="画面读取的锚点" path="src/filmkit/picture/anchor_reads.py" lines=1:23
@source synthesis-plan title="每个段落的任务" path="src/filmkit/narration/jobs.py" lines=219:238
@source synthesis-reuse title="复用或拒绝录音文件" path="src/filmkit/narration/jobs.py" lines=246:274
@source narration-processes title="旁白的多个进程" path="src/filmkit/narration/processes.py" lines=1:21
@source one-model title="唯一运行语音合成模型的模块" path="src/filmkit/narration/group_generation.py" lines=1:4
@source thought-joins title="意群的请求、旁白记录与衔接" path="src/filmkit/narration/thought_groups.py" lines=1:10
@source take-ending title="录音的收尾" path="src/filmkit/narration/take_edges.py" lines=205:232
@source take-fall title="戛然而止的收尾" path="src/filmkit/narration/take_edges.py" lines=27:36
@source take-tail title="最后一个词之后的声音" path="src/filmkit/narration/take_edges.py" lines=49:53
@source retakes-doc title="绑定确切文本的重录" path="src/filmkit/narration/retakes.py" lines=1:18
@source carry-doc title="读音契约修改后沿用录音" path="src/filmkit/narration/carry.py" lines=1:40
@source run-on-doc title="连读录音" path="src/filmkit/narration/run_on.py" lines=1:20
@source audition-propose title="推荐的录音" path="src/filmkit/narration/audition.py" lines=89:108
@source audition-doc title="试音凭什么认定录音合格" path="src/filmkit/narration/audition.py" lines=1:25
@source judgment-doc title="同一套录音判定" path="src/filmkit/narration/judgment.py" lines=1:78
@source judgment-units title="录音必须读出它的文本" path="src/filmkit/narration/judgment.py" lines=145:151
@source hearings-doc title="作者的试听记录" path="src/filmkit/narration/hearings.py" lines=1:43
@source reading-units title="按读音比较的单元" path="src/filmkit/narration/recognition.py" lines=8:42
@source judge-doc title="判定旁白" path="src/filmkit/narration/judge.py" lines=1:35
@source converge-doc title="自行收敛的旁白" path="src/filmkit/narration/converge.py" lines=1:107
@source caption-rate title="录音的字幕阅读速度" path="src/filmkit/narration/caption_rate.py" lines=1:27
@source transcription-doc title="转写结果只是旁证" path="src/filmkit/narration/transcription.py" lines=1:20
@source selection title="选定录音文件" path="src/filmkit/narration/selection.py" lines=128:172
@source speech-refusals title="停顿上限与声明的术语" path="src/filmkit/narration/selection.py" lines=199:209
@source terms-median title="参照处与其他各处比较" path="src/filmkit/narration/terms.py" lines=41:48
@source snapshots title="锁定版本的语音模型" path="src/filmkit/narration/snapshots.py" lines=93:126
@source mlx-audio-pin title="锁定的 mlx-audio" path="pyproject.toml" lines=10:10
@source supply-doc title="下载安装" path="src/filmkit/supply.py" lines=1:26
@source supply-parts title="下载安装的各项" path="src/filmkit/supply.py" lines=308:328
@source assembly-doc title="拼接" path="src/filmkit/soundtrack/assembly.py" lines=1:15
@source abrupt title="拒绝收尾突兀的录音" path="src/filmkit/soundtrack/assembly.py" lines=163:186
@source program-gain title="用一次增益达到节目响度" path="src/filmkit/soundtrack/assembly.py" lines=481:502
@source segment-level title="段落响度向所在章节看齐" path="src/filmkit/soundtrack/level.py" lines=172:200
@source clip-levels title="先匹配段落响度，再匹配章节响度" path="src/filmkit/soundtrack/assembly.py" lines=579:598
@source assembly-record title="拼接记录里的段落条目" path="src/filmkit/soundtrack/assembly.py" lines=413:433
@source releases title="声明的尾音淡出" path="src/filmkit/soundtrack/policy.py" lines=159:170
@source sound-gate title="声音门禁" path="src/filmkit/soundtrack/gates.py" lines=1:23
@source picture-words-doc title="修改后遗留的画面用词" path="src/filmkit/narration/picture_words.py" lines=1:10
@source sentence-onsets title="每句嗓音从首词响起" path="src/filmkit/soundtrack/gates.py" lines=184:248
@source captions-doc title="字幕的起止时间" path="src/filmkit/captions/timing.py" lines=1:24
@source phrasing-terms title="不把术语留在同一行的断行" path="src/filmkit/captions/phrasing.py" lines=18:20
@source gate-doc title="画面门禁" path="src/filmkit/picture/gates.py" lines=1:60
@source frame-gates title="来自评审的规则" path="src/filmkit/picture/gates.py" lines=101:102
@source gate-check title="check-picture" path="src/filmkit/picture/gates.py" lines=552:718
@source detail-gates-doc title="细节检测的问题与例外" path="src/filmkit/picture/detail_gates.py" lines=1:17
@source spacing-doc title="标签周围间距的门禁" path="src/filmkit/picture/spacing_gates.py" lines=1:9
@source spacing-audit title="四种间距下限" path="src/filmkit/picture/frame-audit/spacing.mjs" lines=1:14
@source sync-doc title="名称的每一行和每一部分" path="src/filmkit/picture/sync_audit.py" lines=3:15
@source lit-gates title="说话时画面过暗" path="src/filmkit/picture/lit_gates.py" lines=1:11
@source candidate-inputs title="组装时绑定的输入" path="src/filmkit/picture/rendering.py" lines=99:138
@source rendering-doc title="组装、渲染与校验" path="src/filmkit/picture/rendering.py" lines=1:18
@source require-renderer title="唯一的 canvas 版本" path="src/filmkit/picture/renderer.py" lines=276:284
@source renderer-doc title="引擎的渲染器" path="src/filmkit/picture/renderer.py" lines=1:36
@source renderer-pin title="指定构建版本的 canvas" path="src/filmkit/picture/renderer.py" lines=55:70
@source released-record title="引擎发布时依据的记录" path="src/filmkit/released.json" lines=7:10
@source receipt-renderer title="别的渲染器留下的渲染记录" path="src/filmkit/picture/renderer.py" lines=333:345
@source render-receipt title="渲染记录写明什么" path="src/filmkit/picture/renderer.py" lines=518:533
@source encoding title="画面的编码" path="src/filmkit/picture/encoding.py" lines=1:22
@source faces-doc title="字体只由一处读取" path="src/filmkit/picture/faces.py" lines=1:15
@source subsets-doc title="影片的字体子集" path="src/filmkit/picture/subsets.py" lines=1:13
@source browser-doc title="各项检查所用的浏览器" path="src/filmkit/picture/browser.py" lines=1:7
@source stage title="画面的组装" path="src/filmkit/picture/rendering.py" lines=250:312
@source render-gate title="渲染须有通过的门禁" path="src/filmkit/picture/rendering.py" lines=457:483
@source render title="渲染画面" path="src/filmkit/picture/rendering.py" lines=486:543
@source validate title="校验画面" path="src/filmkit/picture/rendering.py" lines=608:629
@source equivalence-doc title="只在字幕上不同" path="src/filmkit/picture/equivalence.py" lines=1:41
@source qualification-doc title="鉴定渲染器" path="src/filmkit/picture/qualification.py" lines=1:26
@source preview-doc title="预览一段画面" path="src/filmkit/picture/preview.py" lines=1:25
@source tools-doc title="Node 工具运行器" path="src/filmkit/tools.py" lines=1:35
@source headless-doc title="无头运行的画面合成" path="src/filmkit/picture/headless-composition.mjs" lines=1:15
@source motion-flows title="按时钟的每一相位判断流动" path="src/filmkit/picture/motion-audit/flows.mjs" lines=1:9
@source flow-primitive title="流动图元" path="src/filmkit/picture/library/drawing/flows.js" lines=1:13
@source detail-audit-doc title="细节检测" path="src/filmkit/picture/detail-audit.mjs" lines=1:17
@source mass-audit-doc title="重心检测" path="src/filmkit/picture/mass-audit.mjs" lines=1:35
@source package-doc title="打包" path="src/filmkit/delivery/packaging.py" lines=1:32
@source delivered-check title="检查成片" path="src/filmkit/delivery/packaging.py" lines=557:602
@source package-film title="打包每部成片" path="src/filmkit/delivery/packaging.py" lines=615:650
@source package-inputs title="成片包绑定什么" path="src/filmkit/delivery/packaging.py" lines=277:289
@source player-doc title="播放器页面" path="src/filmkit/delivery/player.py" lines=1:5
@source verification-doc title="核验" path="src/filmkit/delivery/verification.py" lines=1:21
@source verify-captions title="字幕文本须排印好" path="src/filmkit/delivery/verification.py" lines=66:87
@source verify-spotlight title="读回 Spotlight 导入的内容" path="src/filmkit/delivery/verification.py" lines=269:299
@source verify-review title="能通过核验的评审" path="src/filmkit/delivery/verification.py" lines=303:368
@source verification-qualify title="一个语言版的检查" path="src/filmkit/delivery/verification.py" lines=392:438
@source film-scan title="成片的静止画面扫描" path="src/filmkit/picture/still_scan.py" lines=23:31
@source reproduction-doc title="复现" path="src/filmkit/delivery/reproduction.py" lines=1:40
@source release-doc title="写出发布清单" path="src/filmkit/delivery/release.py" lines=1:6
@source clean-clone-doc title="标签的干净克隆" path="src/filmkit/delivery/clean_clone.py" lines=1:18
@source documents-doc title="交付到影片的交付文件夹" path="src/filmkit/delivery/folder.py" lines=1:56
@source round-doc title="一轮评审" path="src/filmkit/review/round.py" lines=1:31
@source human-listening title="人工试听单独进行" path="src/filmkit/review/round.py" lines=92:96
@source measurement-doc title="评审测量" path="src/filmkit/review/measurement.py" lines=1:26
@source clarity-doc title="人声清晰度" path="src/filmkit/soundtrack/clarity.py" lines=1:21

## Film Kit 读取什么，又把什么留给影片？ {#p-context}

影片就是存放 `content/film.toml` 的文件夹；引擎按 `FILMKIT_ROOT` 或工作目录找到它。[](source:film-root)影片在自己的 Python 项目里锁定引擎的一个发布标签。[](source:readme-install)影片的 npm 包取引擎自身 `package.json` 写明的版本，`filmkit check` 会点名版本不符者。[](source:readme-install)引擎为支持的每种语言各写一份声明，影片还可以在根目录的 `languages/<code>.toml` 里声明引擎没有的语言；影片声明哪些语言，就有哪些语言版。[](source:languages-doc)[](source:film-languages)[](source:film-editions)

@facts
| 帧率 | 60 fps；脚本若声明帧率，就被拒绝 |
| 采样率 | 48 kHz |
| 节目响度 | -16.5 LUFS，真峰值不超过 -1 dBTP |
| 每个语言版的成片 | 4 部：超高清母版和 1080p 观看版，各有带字幕和无字幕两种 |

这些规格由引擎固定，影片只能照用。[](source:spec-rate)[](source:withdrawn-fps)[](source:spec-sound)[](source:renditions)其余的都由影片在 `content/film.toml` 里声明，下面是仓库自带样例影片的声明。[](source:sample-declaration)

@code id=declaration source=sample-declaration language=toml

@diagram architecture id=context-map source=context.architecture.json title="Film Kit 读取、运行和写出什么"

@steps id=context-steps
| step-ctx-film | 影片仓库 | 声明，每个语言版的脚本、配音设定和读音契约，以及画面合成。[](source:readme-layout) | context-map | ctx-film |
| step-ctx-engine | Film Kit 引擎 | 控制台命令每次运行影片构建流程中的一个子命令；开工之前先检查声明。[](source:cli-doc)[](source:film-load)`filmkit build` 按运行记录，依推导出的顺序逐个运行节点，使目标重新有效。[](source:build-doc)只有上游每个节点都有效，且它等待的门禁都没有拦住它，构建计划才认为这个节点可以运行。[](source:plan-doc)主机若缺少重负载工作要启动的主机工具，`filmkit build` 会在运行任何节点之前指出，然后一个节点也不运行。[](source:build-doc) | context-map | ctx-engine |
| step-ctx-supply | 下载安装步骤 | 只有这一步会联网。它先用 Git 取回来源清单锁定的每份文档，版本以锁定提交为准。[](source:supply-doc)指定构建版本的浏览器、CMUdict 词典、语音分词器、每个模型快照和每个字体子集的完整字体，都按锁定值检查。[](source:supply-doc)构建会读取这一步安装的内容，所以这一步最先运行。[](source:docs-supply-first)`filmkit supply` 后面列出 `source`、`dictionary` 等项时，只下载安装这几项。[](source:supply-parts) | context-map | ctx-supply |
| step-ctx-models | 语音模型 | 语音合成模型负责朗读，强制对齐器标出每个词的时间，识别器负责转写，全部运行于 MLX。[](source:snapshots) | context-map | ctx-models |
| step-ctx-browser | canvas、Chrome | 绘制画面用的 canvas 由影片的 npm 包安装，版本只能是 `@napi-rs/canvas` 1.2.1，引擎一律拒绝其他版本。[](source:require-renderer)[](source:renderer-pin)[](source:released-record)指定构建版本的浏览器只供检查：几何检查、整圈弧线门禁、封面检查和播放器检查。[](source:browser-doc)驱动浏览器的节点在运行记录里锁定它的构建版本，换一个构建版本，这些节点就失效。[](source:browser-pin) | context-map | ctx-browser |
| step-ctx-build | 构建文件夹 | 每个语言版的媒体和记录都写在影片的 `build/` 下，这个文件夹不纳入版本管理。[](source:edition-places) | context-map | ctx-build |
| step-ctx-documents | 交付文件夹 | 影片有两个语言版时，交付步骤用 rsync 同步 25 个交付项，再按各自源文件的 SHA-256 逐一检查。引擎不指定主机上的任何文件夹。文件夹名称由影片用 `delivery_folder` 这个键声明。[](source:documents-doc) | context-map | ctx-documents |

## 一个语言版从脚本到交付成片，要经过哪些步骤？ {#p-route}

每个子命令都在影片文件夹里运行。`filmkit build` 的目标可以是某个语言版或全部语言版的一个节点、一组节点，或者 `all`。[](source:readme-commands)[](source:verbs-targets)

@workflow id=route-flow title="一个语言版，从脚本到交付成片"
| lane narration | 旁白 |
| lane sound | 声音 |
| lane picture | 画面 |
| lane delivery | 交付 |
| route-words | 检查源文件 | security | narration | source:check-doc |
| route-narrate | 朗读每个意群 | backend | narration | source:synthesis-reuse |
| route-align | 对齐、转写 | backend | narration | source:narrate-steps |
| route-select | 选定录音 | security | sound | source:selection |
| route-assemble | 拼接音轨 | backend | sound | source:assembly-doc |
| route-gate | 检查画面 | security | picture | source:gate-check |
| route-render | 组装、渲染 | backend | picture | source:render |
| route-compare | 比对两份画面 | security | picture | source:equivalence-doc |
| route-package | 打包成片 | backend | delivery | source:package-film |
| route-verify | 核验每个输入 | security | delivery | source:verification-qualify |
| route-words > route-narrate | 通过 |
| route-narrate > route-align | |
| route-align > route-select | |
| route-select > route-assemble | |
| route-assemble > route-gate | |
| route-gate > route-render | 通过 | emphasis |
| route-render > route-compare | |
| route-compare > route-package | 通过 |
| route-package > route-verify | |

@steps id=route-steps
| step-route-words | 检查源文件 | `filmkit check` 一次问完影片源文件的所有问题。这项检查被拒绝，或因源文件改动以外的原因（例如缺少记录）而失效时，旁白被拒绝。这项检查因旁白重新读取、或只归它自己判定的源文件改动而失效时，旁白也被拒绝。[](source:check-doc)[](source:plan-holds)影片要求文本评审时，评审记录里没有当前脚本 SHA-256 的通过条目，旁白也被拒绝。[](source:text-review-doc) | route-flow | route-words |
| step-route-narrate | 朗读每个意群 | 每个意群都由模型一次读完，得到一条录音，种子或重录取自配音设定。请求仍然一致的录音文件直接复用。[](source:synthesis-reuse) | route-flow | route-narrate |
| step-route-align | 对齐、转写 | 锁定版本的对齐器标出每个词的起止时间。转写结果只是读音的旁证，不能证明读音正确。[](source:narrate-steps)[](source:transcription-doc)每份录音文件的转写结果按波形、语言和识别器标识缓存。[](source:transcription-doc) | route-flow | route-align |
| step-route-select | 选定录音 | 节点 `select` 把每份录音文件及其对齐结果，绑定到当前的脚本、配音设定和旁白参考录音。若录音文件超出影片的停顿上限，或已声明术语读得与参照处不同，就拒绝这份录音文件。[](source:selection)[](source:speech-refusals)术语参照处的首个元音若比本语言版其他各处的中位数开口更大，也会被拒绝。[](source:terms-median) | route-flow | route-select |
| step-route-assemble | 拼接音轨 | 拼接步骤设计停顿，匹配每个意群、段落和章节的响度，并用一次增益达到节目响度。若排好的音轨里有超出影片上限的无标点停顿，或已声明术语读得与参照处不同，拼接步骤就拒绝这条音轨。[](source:assembly-doc)[](source:clip-levels)[](source:program-gain)语言版的片长是排好的语音、间隔、结尾静音和片尾字幕之和，向上取整到整秒。[](source:assembly-doc)随后节点 `check-sound` 检查拼好的音轨。段落清晰度低于影片声明的下限、收尾突兀或被截断、短语戛然而止，都会被拒绝。[](source:sound-gate)影片声明上一版的声音门禁记录时，重录音的意群若比上一版低出声明余量，也被拒绝。[](source:sound-gate) | route-flow | route-assemble |
| step-route-gate | 检查画面 | `check-picture` 检测每一帧、每个标签的同步和动效，还检测单条线、逐步画出的线条和名称这三类细节。它还测量无字幕组装画面中的重心，然后写出门禁记录。[](source:gate-doc)[](source:detail-gates-doc)影片若声明了间距下限，静止时两个标签之间、标签与标记之间的间距小于下限，也算门禁问题。[](source:spacing-doc)[](source:spacing-audit)同步检测把名称的每一行、每一部分都对照它自己的词句，判法与整个名称相同。[](source:sync-doc) | route-flow | route-gate |
| step-route-render | 组装、渲染 | 带字幕画面和无字幕画面各自从自己的那份组装；门禁记录写明通过之后，引擎的渲染器才在原生 canvas 上分别绘制。[](source:stage)[](source:render-gate)[](source:render)[](source:renderer-doc)派生画面已撤下：加载器拒绝 `uncaptioned_picture`，每部影片都由它实际显示的画面编码。[](source:withdrawn-uncaptioned)| route-flow | route-render |
| step-route-compare | 比对两份画面 | 字幕证明绑定合成、时间线、语言版的画面值和引擎版本。[](source:equivalence-doc)`compare-pictures` 不解码任何画面；它读取字幕证明给出的字幕带，再比对两份画面每帧在字幕带之外各行的摘要。某一帧带内摘要与相邻两帧都不同、而相邻两帧彼此相同时，拒绝这一帧。[](source:equivalence-doc) | route-flow | route-compare |
| step-route-package | 打包成片 | FFmpeg 把每部成片的画面（带字幕或无字幕）与音轨和章节封装在一起；每部成片都先检查，再链接到位。[](source:package-doc)[](source:package-film) | route-flow | route-package |
| step-route-verify | 核验每个输入 | 运行记录通过之后，核验器才读取并解码记录没有写明的内容。检查范围包括旁白内容、两份画面是否等效、带字幕画面的几何检查记录、解码后全部四部成片和评审。主机上有 `mdimport` 时，还读回 Spotlight 从每部成片导入的关键词和作者。[](source:verification-doc)[](source:verify-spotlight)1080p 带字幕观看版没通过节点 `scan-film` 的静止画面扫描，核验和交付都拒绝这个语言版。[](source:verification-doc)[](source:film-scan) | route-flow | route-verify |

## 开始朗读之前，要检查什么？ {#p-words}

`filmkit check` 在一次运行里问完影片源文件的所有问题，前面的问题查出什么都不影响后面。[](source:check-doc)

@facts
| 概念 | 每个段落声明的概念在两个语言版中相同，都要用认可的说法讲到。旁白、标题、字幕术语、发布文案、播放器摘要、入口页和画面源文件里，都不能出现声明为反例的说法。[](source:concepts-doc) |
| 来源 | 来源清单锁定的每份文档，都要对照取回记录和来源清单检查；段落指明的每个小节，也要对照所在文档检查。[](source:check-doc) |
| 引文 | 每条概念引文都必须能在 `filmkit supply` 为锁定提交取回的对应文档里找到。[](source:concepts-doc) |
| 语体 | 观众在画面之外读到的文字里，不得有影片未在该处豁免的正式书面语体错误级用法。[](source:concepts-doc)[](source:register-doc)这项检查运行引擎锁定的 Vale。[](source:check-doc) |
| 读音 | 关注列表中每个汉字都必须落在声明过的词里，这个词的读音必须是字典读音。字典按上下文读成别的音时，这个词要记下原因。[](source:readings-doc)[](source:watch-list)随后，语音分词器在语音收到的朗读文本里逐处读这些字。词元读成别的音就拒绝，除非这个词记下原因，或有试听记录写明 `readings`。[](source:readings-doc) |
| 名称 | 中文旁白里的每个拉丁字母单词，和每个至少含两个大写字母的英文单词，都要声明读法。[](source:readings-doc) |
| 同形异音词 | 每处同形异音词都要在所属语言版的读音记录里记下词性，而且这个词在该词性下必须有对应的读音。[](source:readings-doc) |
| 术语 | 每种语言的文本规范化，都必须让每个声明的拉丁字母术语只有一种读法。凡是说到该术语的语言版，都必须包含它的参照处。语言版用其他字母改拼的名称，必须是已声明的术语。[](source:readings-doc) |
| 字幕术语 | 每个语言版的字幕术语，都必须出现在本语言版旁白的字幕句子里。[](source:check-doc)语言版的字幕断行若不把术语保留在同一行，它声明的每个字幕术语都会被拒绝。[](source:phrasing-terms) |
| 参考录音 | 每个语言版的参考录音，都必须与配音设定写明的 SHA-256 一致。影片存有旁白基准录音时，每份配音设定的生成链都必须从它连到参考录音。[](source:references-doc) |
| 引擎写出的源文件 | 引擎整份写出的源文件，如各语言版脚本、配音设定和读音记录，必须与引擎写出时的 JSON 格式逐字节一致。格式不符的文件会被点名，并附上把它写回的命令。[](source:check-doc) |
| 锚点 | 段落可以在自己的文字里标出锚点。每个语言版都按脚本推导出的时间线绘制画面；画面读取了未标出的锚点，检查就拒绝。[](source:anchors-doc)[](source:anchor-reads-doc) |
| 字体子集 | 影片声明的每个字体子集，都必须包含影片绘制的每个字符。`filmkit subset` 按这些字符从完整字体中裁出子集。[](source:check-doc)[](source:subsets-doc) |
| 章节停顿 | 超过一章的语言版，其声明的设计章节停顿短于影片 `chapter_hold` 所需的最短停顿时，被点名。[](source:check-doc) |

@callout level=note title="一次检查，列出全部问题"
| 这项检查一次列出全部问题，加 `--read-only` 时不写任何文件。[](source:check-doc)[](source:readme-commands)检查被拒绝，或因源文件改动以外的原因而失效时，旁白在任何语音模型加载之前就被拒绝。[](source:narrate-gate)[](source:plan-holds)检查因旁白重新读取、或只归它自己判定的源文件改动而失效时，旁白也被拒绝。[](source:plan-holds)影片还可以要求脚本先过文本评审；记录里没有当前脚本的通过条目时，旁白在加载任何模型之前被拒绝。[](source:text-review-doc)输入中有会使 `filmkit narrate` 被拒绝的问题时，它在动手之前就被拒绝；`filmkit plan` 也会预先列出这些问题。[](source:cli-doc) |

## 一个意群的录音怎样进入音轨？ {#p-takes}

如果一个意群的录音在最后一个音节中途结束，拼接步骤会拒绝它。[](source:abrupt)

@diagram lifecycle id=take-life source=take.lifecycle.json title="一个意群的录音，从种子到音轨"

@steps id=take-steps
| step-take-narrated | 已朗读 | 意群的请求写明它的文本、朗读文本和种子。只有一个模块运行语音合成模型；每条录音与下一条之间，只靠补入的静音衔接。[](source:synthesis-plan)[](source:one-model)[](source:thought-joins)读音契约改了键名或作了其他修改，只要段落朗读文本不变，保留的录音就按新请求指纹沿用，字节不变。沿用的录音不加载语音合成模型。段落重新朗读时，试听记录点名的录音只要自身请求未变，就保留下来。[](source:carry-doc) | take-life | take-narrated |
| step-take-judged | 已判定 | 录音最后 30 ms 安静，且最后一个音节渐渐消失而非戛然而止，才算自然收尾。[](source:take-ending)最后一个响亮音节落到静音有多快，以及落下之前的浊音程度，都取 1 ms 帧网格上各相位的中位数。声音落下后若再次升起并渐渐消失，那是塞音除阻之前的闭塞，除阻才算收尾。[](source:take-fall) | take-life | take-judged |
| step-take-abrupt | 收尾突兀 | 拼接步骤列出每个收尾突兀的意群，并拒绝这个语言版。[](source:abrupt) | take-life | take-abrupt |
| step-take-auditioned | 已试音 | 试音换其他种子朗读，或者连读到下一个意群，再在静音处剪开。各判定项都不拒绝的录音才会被推荐。清晰度达到合格线的录音，排在留待作者试听者之前；同类之中，读出指定短语者优先。绑定的重录保存自身文本和朗读文本的 SHA-256。[](source:audition-propose)[](source:run-on-doc)[](source:retakes-doc) | take-life | take-auditioned |
| step-take-released | 尾音淡出 | 影片可以为某一处衔接声明不超过 0.3 s 的尾音淡出，拼接步骤让这段尾音渐隐进静音。[](source:releases) | take-life | take-released |
| step-take-selected | 已选定 | 选定步骤把每份录音文件及其对齐结果，绑定到当前的脚本、配音设定和旁白参考录音。[](source:selection) | take-life | take-selected |
| step-take-assembled | 已拼接 | 脚本的 `voice_performance` 可以声明 `segment_level_tolerance_db`，取值 0.1 到 3.0。[](source:readme-levels)段落内各意群响度匹配后的中位数，若与所在章节的中位数相差超过容差，拼接步骤就把该段落调到容差边缘。[](source:segment-level)这一步排在章节的响度匹配之前，只用一次不超过 2 dB 的静态增益，并让段落峰值低于 -1 dBFS。[](source:clip-levels)[](source:segment-level)音轨的综合响度为 -16.5 LUFS，真峰值上限为 -1 dBTP。[](source:program-level)[](source:program-gain) | take-life | take-assembled |

@facts
| 判定项 | 试音、`judge` 和 `converge` 共用同一套录音判定，共十一个判定项。[](source:judgment-doc)[](source:audition-doc)前六项是长度、收尾、短语结尾、最后一个词之后的声音、开头和无标点停顿。后五项是已声明术语、差异单元、清晰度、字幕阅读速度和说话语速。最后一个词之后，嗓音衰减、出现 0.2 s 静音，此后再听到任何声音，录音就被拒绝。没有对齐条目的录音，这一项不判定。[](source:judgment-doc)[](source:take-tail) |
| 字词相符 | 录音转写结果按读音比较，不得有任何单元与文本不同；其余限值都取自影片的声明或引擎常量。[](source:judgment-units)[](source:judgment-doc)按读音比较时，读音相同的汉字算同一个单元。拉丁字母单元比较其中的字母和数字；在英文版里，也按锁定版本 CMUdict 中的读音比较。[](source:reading-units) |
| 清晰度 | 录音清晰度低于影片为单个意群声明的合格线时，不拒绝，而是留待作者试听；只声明下限时，清晰度只记录、不判定。[](source:judgment-doc)收敛最后一轮之后，只因 `units` 仍被拒绝的意群，也留待作者试听。[](source:converge-doc) |
| 字幕阅读速度 | 录音若有字幕条快于本语言的阅读速度，且影片未声明这条字幕，就被拒绝；计时方式与声音门禁相同。[](source:caption-rate)[](source:judgment-doc)试听记录不能免除这一项；语言未声明阅读速度时，这一项只记录、不判定。[](source:caption-rate)[](source:judgment-doc)声明了阅读速度的语言，按各词时间为意群选择字幕断行，让读得太快的行更少。[](source:captions-doc) |
| 试听 | 作者试听某条录音后，按其音频 SHA-256 记入 `[[narration.heard]]`；这条记录只对这条录音、只对写明的判定项有效。[](source:hearings-doc)绑定试音结果时，若要给意群换上另一条录音，会在朗读之前逐条点出这些意群的试听记录。[](source:hearings-doc)试听记录还可以写 `readings`，它不免除任何判定项；词元读成别的音的每一处，交付都要等作者试听过。[](source:hearings-doc) |
| 参照处试听 | 试听记录也可以写 `reference`，表示作者听过含某个术语参照处的录音。它不免除任何判定项；`judge` 和 `converge` 会标出每个参照处已试听还是待试听。[](source:hearings-doc)[](source:judge-doc) |
| 选择 | 各判定项都不拒绝的录音里，先比余量，取最大者；余量相同再比收尾，取最安静者；仍相同就取最小种子。[](source:judgment-doc) |
| 收敛 | `filmkit narrate` 不需要影片作者给出试音目标文件、短语或种子，就把一个语言版的旁白定下来。[](source:converge-doc)它先解除不再对应自身朗读文本、或连读剪切点不再成立的重录，再朗读尚缺部分，判定每个意群。[](source:converge-doc)随后为被拒绝的意群生成候选录音，种子与试音相同；绑定余量最大的合格候选，再重新朗读、判定，最后试连读录音。被说话语速这一项拒绝的意群，候选改从配音设定声明的速率参考录音里取。速率参考录音就是把参考录音放慢到某个速率所得的那份。先取速率最接近 1 的一份，在那一份上每个候选仍然太快，才换下一份。[](source:converge-doc)仍被拒绝的意群会被列为“按现有文本读不出合格录音”，任何判定项都不为它放宽；录音清晰度低于合格线的意群，则留待作者试听。[](source:converge-doc)[](source:hearings-doc) |
| 片长 | 语言版的片长随旁白而定：拼接步骤算出片长，并向上取整到整秒。[](source:assembly-doc)收敛定下语言版后，按同样的算法算出片长，不会出现片长不符的情况。[](source:converge-doc) |

@callout level=note title="录音为何会在音节中途结束"
| mlx-audio 0.6.4 生成的带参考上下文录音，可能在最后一个音节中途结束，上游的修复是 `Blaizzy/mlx-audio#1116`。[](source:changelog-050)从 mlx-audio 0.6.5 起，裁剪解码音频时会保留首个码本 id 为 0 的帧。[](source:changelog-0231)引擎锁定 mlx-audio 0.6.8。[](source:mlx-audio-pin) |

## 每份记录绑定什么？ {#p-records}

每份记录写明这一步所读文件的 SHA-256；读取这份记录的步骤发现字节对不上，就拒绝。[](source:candidate-inputs)[](source:render-gate)

@diagram erd id=records-erd source=records.erd.json title="每份记录绑定什么"

@steps id=records-steps
| step-rec-selection | narration-selected.json | 绑定脚本和配音设定，并按波形的 SHA-256 绑定每份录音文件。[](source:selection) | records-erd | rec-selection |
| step-rec-assembly | audio-assembly.json | 绑定脚本和它写出的音轨，以及设计好的停顿和节目响度。[](source:assembly-doc)它把每个段落的增益记为 `segment_gain_db`。[](source:assembly-record) | records-erd | rec-assembly |
| step-rec-stage | stage.json | 绑定脚本、时间线、拼接记录、音轨、来源清单和语言版的画面值，以及组装出的每个文件。[](source:candidate-inputs)[](source:stage)它还写明渲染器注册的字体和画面所用的语言。[](source:stage) | records-erd | rec-stage |
| step-rec-gates | picture-gates.json | 绑定检测所依据的画面合成、时间线、样式表、字体、引擎版本和无字幕组装画面。[](source:gate-check)[](source:gate-doc) | records-erd | rec-gates |
| step-rec-package | film-package.json | 绑定两份画面及其等效性记录、音轨、封面、脚本、章节和影片的 `VERSION`，以及每部成片自身的 SHA-256。[](source:package-inputs)[](source:package-film) | records-erd | rec-package |

@callout level=note title="每个节点都有运行记录"
| 节点每运行一次就写一份运行记录：每个输入和输出的路径、大小、时间和 SHA-256，运行的引擎及其锁定项，以及运行结果。[](source:records-doc)记录还写明开始时间、秒数、各环节，以及首尾两次的主机 1 分钟负载和内存。[](source:records-doc)[](source:runs-doc)节点只读源文件的一部分时（例如声明里的一张表），记录只写这一部分的摘要。[](source:records-doc)`filmkit plan` 按记录判定每个节点；字节若不能由任何已声明的写入方的记录解释，`filmkit verify` 就拒绝它。[](source:plan-doc)[](source:verify-doc) |

## 画面渲染之前，必须通过什么？ {#p-picture}

逐帧检测、动效检测和细节检测用 canvas 替身，无头运行影片自己的画面合成。[](source:headless-doc)[](source:detail-audit-doc)重心检测像渲染器一样绘制无字幕组装画面，但不编码。[](source:mass-audit-doc)`filmkit preview` 在已有旁白的当前构建上取语言版中的一段，像门禁一样检查；除非只做检测，再连同声音绘成 1080p 画面。[](source:preview-doc)

共享绘制库带有流动图元，画出的每条流动把它的路径和点发布到布局里供检测读取。[](source:flow-primitive)流动的路径在相邻帧之间移动时，动效检测每隔 0.1 s 扫一遍时钟，并把最差的相位记为节奏问题。[](source:motion-flows)

@sequence id=picture-flow title="从组装到校验通过的画面"
| actor pic-command | 构建图 | frontend | source:build-doc |
| actor pic-gate | 画面门禁 | security | source:gate-check |
| actor pic-tools | Node 工具运行器 | backend | source:tools-doc |
| actor pic-record | 门禁记录 | database | source:gate-doc |
| actor pic-render | 画面渲染 | backend | source:render |
| actor pic-renderer | 原生渲染器 | backend | source:renderer-doc |
| phase | 组装 |
| pic-command | pic-render | stage-picture |
| phase | 门禁 |
| pic-command | pic-gate | check-picture |
| pic-gate | pic-tools | 逐帧、动效、细节与重心检测 |
| pic-tools | pic-gate | 报告与绘制记录 | return |
| pic-gate | pic-record | 通过或拒绝 |
| phase | 渲染 |
| pic-command | pic-render | render-picture |
| pic-render | pic-record | 读取记录 |
| pic-record | pic-render | 对应当前输入且通过 | return |
| pic-render | pic-renderer | 绘制组装好的画面 | emphasis |
| pic-renderer | pic-render | 画面与渲染记录 | return |
| phase | 校验 |
| pic-command | pic-render | validate-picture |

@steps id=picture-steps
| step-pic-stage | 画面渲染 | `stage-picture` 把时间线、脚本和样式内联进一份文档，并在 `stage.json` 中记下它的输入。[](source:stage)画面数据另存为 `film.json`，其中有语言版的画面用词、字幕大小、该语言的取值和 `[picture] chapter_hold`（章节卡片全不透明停留的秒数，不声明时为 1.0 s）；记录里还写明字体和语言。[](source:rendering-doc)[](source:stage)[](source:chapter-hold) | picture-flow | pic-render | | pic-command-to-pic-render-1 |
| step-pic-gate | 画面门禁 | `check-picture` 用工具运行器同时执行逐帧、动效、细节和重心检测，再对逐帧检测的绘制记录执行同步检测。[](source:gate-check)[](source:tools-doc)场景亮部的重心偏离 x 960 超过 90 px、持续不少于 1.5 s 的时段，会被列为门禁问题。上下偏离 y 510 超过 50 px、持续不少于 2 s 的静止状态，也是门禁问题。[](source:gate-doc)[](source:changelog-0350)声明了 `[picture.lit]` 的影片，意群说话时内容区域亮格占比低于下限达到声明时长，也算门禁问题，除非该意群列为例外。[](source:lit-gates) | picture-flow | pic-gate | | pic-command-to-pic-gate-1,pic-gate-to-pic-tools-1,pic-tools-to-pic-gate-1 |
| step-pic-record | 门禁记录 | 绑定检测所依据的输入（包括语言版的画面值），并列出每个门禁问题。已声明的标题在片头显示时间太短算一个，静止文字的对比度低于 4.5:1 也算一个。只要有一个门禁问题，就拒绝渲染。[](source:gate-doc)细节检测的问题、大幅偏离中心的时段和间距低于下限的一对，影片都可以声明为例外并写明理由，门禁记录照此列出。[](source:detail-gates-doc)[](source:spacing-doc) | picture-flow | pic-record | | pic-gate-to-pic-record-1 |
| step-pic-render | 原生渲染器 | `render-picture` 找不到当前输入的通过记录就拒绝，否则渲染组装好的完整超高清带字幕画面。[](source:render-gate)[](source:render)渲染器在 `@napi-rs/canvas` 的 canvas 上绘制，文字交给主机自带的文字渲染器；画面按编码器的关键帧网格分组，只绘制输入有变的分组，最多分四段同时绘制，再以流复制合并。[](source:renderer-doc)节点 `render-picture-uncaptioned` 从它自己组装的那份画面绘制无字幕画面，与带字幕画面一样。[](source:render) | picture-flow | pic-renderer | | pic-render-to-pic-record-1,pic-record-to-pic-render-1,pic-render-to-pic-renderer-1,pic-renderer-to-pic-render-1 |
| step-pic-validate | 构建图 | `validate-picture` 把画面绑定到它的渲染记录和组装好的文档，并检查每一帧是否落在 60 fps 网格上。[](source:validate)渲染记录写明 canvas 包、渲染时加载的原生库和文字渲染器。它还写明各分组的键以及这次渲染是重绘还是复用，还有分段数。字幕带的行和每帧字幕带内外各行的摘要文件也在其中。另有最低亮度 PSNR，不记时间和路径。[](source:render-receipt)记录里的 canvas 包、版本或文字渲染器不是引擎所用的，或关键帧偏离 2 s 网格，都拒绝。[](source:receipt-renderer)[](source:validate)[](source:encoding) | picture-flow | pic-command | | pic-command-to-pic-render-3 |

@callout level=note title="可测量的规则，不是审美"
| 门禁拒绝的每一项逐帧问题，都由 DDWG 评审转成了交付影片必须遵守的规则。[](source:frame-gates)审美仍由评审判断。[](source:verification-doc) |

## 构建靠哪些部件完成？ {#p-parts}

每个箭头都从一个部件指向它调用的部件。

@diagram architecture id=parts-map source=parts.architecture.json title="撑起一个语言版的部件"

@steps id=parts-steps
| step-part-narrate | 旁白命令 | 构建计划认为该语言版的旁白可以运行时，以独立进程依次运行语音合成、对齐和转写。[](source:narrate-steps)[](source:narrate-gate) | parts-map | part-narrate |
| step-part-produce | 构建图 | 逐个运行已失效节点的负责模块，并写出该节点的运行记录。[](source:build-doc)[](source:runs-doc)每次运行都把输出写进以输入命名的文件夹，文件夹名就是由输入、引擎版本和锁定值算出的键。[](source:places-doc)节点的输入若对应某次已保留且通过的运行，构建就直接采用，不再运行。[](source:build-doc) | parts-map | part-produce |
| step-part-takes | 意群录音 | 每个意群的请求、旁白记录和衔接，都对照留存的每份记录重新检查。[](source:thought-joins)需要生成的段落分给语音合成模型的多个进程：主机每 16 GB 内存一个，最多三个。[](source:narration-processes) | parts-map | part-takes |
| step-part-judgment | 录音判定 | 按影片对录音的全部判定项，判定一个意群的一条录音；未通过哪几项，一次列全。[](source:judgment-doc)`python -m filmkit.narration.judge` 判定语言版旁白记录里的每个意群，并在旁白记录旁边写出 `judgment.json`。[](source:judge-doc) | parts-map | part-judgment |
| step-part-sound | 音轨拼接 | 写出音轨、带字幕的时间线和拼接记录。[](source:assembly-doc)每个字幕条的文本是对应短语的排印稿，直引号已换成弯引号。[](source:captions-doc)声音门禁按评审的测法读取段落清晰度。整条音轨的保留帧里，只取中心落在该段落内的帧。[](source:sound-gate)[](source:clarity-doc)某句的嗓音若在首词对齐后的起点之后超过 0.15 s 才响起，或到时仍听不到，声音门禁拒绝这一句。[](source:sentence-onsets)影片声明上一版声音门禁记录时，门禁还拒绝清晰度比上一版低出声明余量的重录音意群。[](source:sound-gate) | parts-map | part-sound |
| step-part-gate | 画面门禁 | 写出门禁记录；只要还剩一个门禁问题，就拒绝。[](source:gate-doc) | parts-map | part-gate |
| step-part-render | 画面渲染 | 带字幕的超高清画面和无字幕画面各自从自己组装的那一份渲染，校验两份画面，并证明二者只在字幕上不同。[](source:render)[](source:equivalence-doc)`qualify-renderer` 把组装好的带字幕画面再渲染一次，比对两次渲染的结果，所有行都参与比对。[](source:qualification-doc)第二次渲染换一个分段数，两次渲染所绘帧的摘要必须相同。[](source:qualification-doc)一个读者读出全部 `@font-face` 规则，供检测用的文字宽度表和渲染器共用；canvas 无法照办的规则，它也点名拒绝。[](source:faces-doc) | parts-map | part-render |
| step-part-renderer | 原生渲染器 | 在原生 canvas 上绘制组装好的画面，不用浏览器，按编码器的关键帧网格分组，每一帧都送进 x264 编码器。[](source:renderer-doc)引擎在记录 `released.json` 里锁定 `@napi-rs/canvas` 1.2.1。[](source:released-record)在 Apple 芯片上，渲染器还锁定它原生库的 SHA-256。[](source:renderer-pin) | parts-map | part-renderer |
| step-part-package | 打包 | 派生观看包，写出全部四部成片，每部都先检查再链接到位。每部成片和每个页面都写明影片的版本号。[](source:package-doc) | parts-map | part-package |
| step-part-verify | 核验 | `filmkit verify` 先核对运行记录，核验器再检查记录没有写明的内容，解码全部四部成片，不写任何文件。[](source:verification-doc)字幕条的文本若没有排印好，就拒绝。[](source:verify-captions) | parts-map | part-verify |

## 交付的语言版包含什么，又怎样验收？ {#p-delivery}

影片有两个语言版时，交付步骤把恰好 25 个交付项放进影片的交付文件夹，再把它们读回。[](source:documents-doc)

@tree id=delivery-tree title="两个语言版的 25 个交付项"
| dl-root | 交付文件夹 | - |
| dl-entry | 入口页（选择语言） | dl-root |
| dl-edition | zh 和 en 各一套 | dl-root |
| dl-uhd | 超高清母版 | dl-edition |
| dl-hd | 1080p 观看版 | dl-edition |
| dl-cover | 封面，PNG 和 JPEG | dl-edition |
| dl-subtitles | SRT 和 VTT | dl-edition |
| dl-transcript | 讲稿 | dl-edition |
| dl-chapters | 章节，JSON 和 FFmetadata | dl-edition |
| dl-player | 播放器页面 | dl-edition |

@steps id=delivery-steps
| step-dl-root | 交付文件夹 | 文件夹由 `filmkit deliver --to` 指定；否则取影片声明的名称，放在 `FILMKIT_DELIVERY_ROOT` 所指根目录之下，没有该设置就放在用户的视频文件夹下。不该用作交付文件夹的目的地一律拒绝，例如影片根目录或它里面的文件夹。rsync 改动任何内容之前，真实浏览器先读回入口页和两个播放器，并播放每个播放器的全部四部成片。随后 rsync 复制字节不同的每个交付项，并把替换掉的每一项留作回滚副本。[](source:documents-doc) | delivery-tree | dl-root |
| step-dl-uhd | 超高清母版 | 一部的字幕绘在画面上，一部不带字幕，各自复制自己那份画面的视频流。全部四部成片的音轨、章节、封面和发布元数据标签都相同，创建日期取语言版声明的上映日期。脚本没有声明 `release.date` 的，在开始任何编码之前就被拒绝。[](source:renditions)[](source:package-doc) | delivery-tree | dl-uhd |
| step-dl-hd | 1080p 观看版 | 每部都经软件解码，按每 2×2 像素块取平均，再用 x264 编码，每 2 s 强制一个关键帧。同一尺寸的两部成片，都以相同方式从各自画面制成。[](source:renditions)任何成片都不得含 B 帧。[](source:delivered-check) | delivery-tree | dl-hd |
| step-dl-player | 播放器页面 | 播放器由引擎渲染；影片只声明每个语言版的摘要和播放器的五种颜色。[](source:player-doc) | delivery-tree | dl-player |
| step-dl-chapters | 章节，JSON 和 FFmetadata | 每部成片的每条轨道都标明所属语言版的语言。打包步骤原地写入章节轨的语言。[](source:delivered-check)[](source:package-doc) | delivery-tree | dl-chapters |

| 检查     | 读取什么                                                                                                                                                                                                                                | 通过意味着什么                                                                             |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 评审轮次 | 附有每部成片 SHA-256 的提示词，以及本轮的测量结果，由 `filmkit review prepare` 一次写出[](source:round-doc)[](source:measurement-doc)                                                                                                   | 独立评审按每个声明的维度，为每个语言版打分 {good:已打分}                                   |
| 核验     | 先是运行记录，再是旁白内容、渲染、静止画面扫描、解码后的成片、Spotlight 导入的内容和评审[](source:verification-doc)[](source:verification-qualify)[](source:verify-spotlight)[](source:verify-review)                                   | 语言版绑定当前输入，评审达到影片的评审下限 {good:已绑定}                                   |
| 复现     | 发布清单和已发布资产；发布清单由 `filmkit release` 依据已交付的构建写出；加 `--clean-clone` 时，先确认影片仓库是某个标签的干净克隆，且构建就在这个克隆里完成[](source:reproduction-doc)[](source:release-doc)[](source:clean-clone-doc) | 重建结果的解码音频、流、章节和标签都与已发布版本一致，每一帧都达到 PSNR 下限 {good:已复现} |

## Film Kit 怎样走到今天？ {#p-history}

Film Kit 在 2026 年 10 月 30 日发布 v0.1.0，12 月 31 日发布 v0.61.0。[](source:changelog-010)[](source:changelog-0610)时间线列出改变影片制作方式的六十二个版本，时间线上最近三个是 v0.59.0、v0.60.0 和 v0.61.0。[](source:changelog-0590)[](source:changelog-0600)[](source:changelog-0610)时间线上还有补丁版本 v0.21.1 和 v0.21.2，它们只更新了仓库工具链和锁定的依赖包。[](source:changelog-0211)[](source:changelog-0212)v0.21.3 也是如此，没有列入时间线。[](source:changelog-0213)

v0.26.1、v0.34.1、v0.34.2 和 v0.44.2 只改了仓库的工具链、CI 和锁文件，也没有列入时间线。[](source:changelog-0261)[](source:changelog-0341)[](source:changelog-0342)[](source:changelog-0442)v0.36.0 把 README 的大部分内容移到 `docs/` 下的页面，并让仓库改用新版 ETHOS。它没有改动引擎代码，也不改变任何影片的产出，所以没有列入时间线。[](source:changelog-0360)

v0.22.1 把渲染器换成 HyperFrames 0.9.46，样例影片的十二部成片解码后各帧不变。[](source:changelog-0221)这个版本也没有列入时间线。仓库里没有带日期的路线图，还没做的事列在本页最后。

@diagram timeline id=history source=history.timeline.json title="Film Kit 怎样走到今天"

## 已交付什么，还有什么未解决？ {#p-maturity}

引擎改动不会改变任何影片的输出字节，除非该发布版本另有说明。[](source:agents-contract)

| 方面           | 状态                            | 含义                                                                                                                                                                                                                                                                                                               |
| -------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 平台           | Apple 芯片 {caution:仅一个平台} | 语音模型运行于 MLX，所以引擎需要 Apple 芯片的 Mac。[](source:readme-requirements)                                                                                                                                                                                                                                  |
| 样例影片       | 本地验收 {caution:不在 CI 中}   | 构建它需要语音模型和指定构建版本的浏览器，所以只在本地验收；托管 CI 运行完整的证明。[](source:readme-dev)                                                                                                                                                                                                          |
| 人工试听       | 单独进行 {caution:不计分}       | 评审依据自动化证据为音频打分；人工试听是之后的验收。[](source:human-listening)                                                                                                                                                                                                                                     |
| 录音收尾       | 有防护 {good:拒绝}              | mlx-audio 0.6.5 已包含上游的修复，引擎锁定 0.6.8。[](source:changelog-0231)[](source:mlx-audio-pin)每条录音仍要判定收尾，拼接步骤拒绝收尾突兀的录音。[](source:judgment-doc)[](source:abrupt)                                                                                                                      |
| 文字宽度       | 实测 {good:影片自己的字体}      | 检测时用影片自己的字体测量文字宽度；文字高度仍用估算值。[](source:readme-metrics)                                                                                                                                                                                                                                  |
| 静止时偏离中心 | 一律拒绝 {good:不论后续}        | 偏离 x 960 超过 50 px、持续不少于 2 s 的静止状态，门禁一律拒绝。不论它是排定的构图，还是在后续部分长出之前暂时停留，都不例外。[](source:readme-balance)                                                                                                                                                            |
| 新的渲染器     | 锁定版本 {caution:由影片决定}   | 影片继续锁定现有的 `filmkit` 版本，直到用新的发布版本制作、评审并验收一个语言版。[](source:changelog-pin)采用 v0.24.0 及以后版本的影片，要按引擎的版本声明 `@napi-rs/canvas` 并重新渲染画面：渲染记录里没有写明 canvas，校验就拒绝。[](source:readme-install)[](source:released-record)[](source:receipt-renderer) |

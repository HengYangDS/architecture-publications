# How does Architecture Publisher turn an architecture model into the plates and a page? {#guide}

`archpub` reads one model, binds the files its components claim at the pinned revision and plans its views. It lays each view out on one grid, composes each as a plate, typesets the plates with Typst and delivers one Archify page.[](source:contract-processing) A manifest binds every artifact to its inputs, and a named reviewer accepts the delivery before it is published.[](source:contract-product)[](source:contract-acceptance)

- [The model is the only source of meaning](block:p-model): the publisher never infers architecture from code.[](source:model-meaning)[](source:contract-meaning)
- [Git is only read](block:p-files): each file comes from the pinned commit, and the checkout never changes.[](source:model-repo)
- [A layout with an overlap is never drawn](block:p-layout), and a view that no layout draws is refused, not shrunk.[](source:contract-layout-floor)
- [Only an accepted delivery is published](block:p-accept), and never over a different one.[](source:contract-acceptance)

@answer scope="Architecture Publisher v0.32.0 · commit da6c5cef · its source and its own documents · re-pin counts measured on 2026-12-30"
@meta locale=en style=editorial feedback_links=false
@source contract-product title="The product" path="docs/reference/product-contract.md" lines=12:20
@source contract-meaning title="Who owns meaning and form" path="docs/reference/product-contract.md" lines=37:42
@source contract-processing title="The six steps of a build" path="docs/reference/product-contract.md" lines=73:85
@source contract-bytes title="The same inputs, the same bytes" path="docs/reference/product-contract.md" lines=87:89
@source contract-guide title="The guide and the generated page" path="docs/reference/product-contract.md" lines=144:154
@source contract-layout-floor title="Cards, wires and no overlap" path="docs/reference/product-contract.md" lines=167:180
@source contract-acceptance title="Acceptance and publication" path="docs/reference/product-contract.md" lines=196:200
@source contract-counts title="Counts, never refusals" path="docs/reference/product-contract.md" lines=211:213
@source model-meaning title="The only source of meaning" path="docs/reference/model.md" lines=11:17
@source model-fields title="Top-level fields" path="docs/reference/model.md" lines=61:89
@source model-unknown title="Unknown fields" path="docs/reference/model.md" lines=110:111
@source model-claims title="The most specific claim" path="docs/reference/model.md" lines=196:213
@source model-repo title="Reading at the revision" path="docs/reference/model.md" lines=208:216
@source model-version-one title="From earlier versions" path="docs/reference/model.md" lines=266:279
@source model-coverage title="Coverage paths and globs" path="docs/reference/model.md" lines=292:298
@source model-repin title="The re-pin worklist" path="docs/reference/model.md" lines=320:332
@source model-shifted title="Shifted and touched citations" path="docs/reference/model.md" lines=334:337
@source model-overview title="The overview a model states" path="docs/reference/overview.md" lines=11:17
@source model-groups title="Groups" path="docs/reference/model.md" lines=497:513
@source model-views title="Views" path="docs/reference/model.md" lines=515:530
@source model-views-plan title="Declared and planned views" path="docs/reference/model.md" lines=573:576
@source ops-check title="archpub check" path="docs/reference/operations.md" lines=100:112
@source ops-needs title="What the publisher needs" path="docs/reference/operations.md" lines=63:73
@source ops-build title="archpub build" path="docs/reference/operations.md" lines=113:115
@source ops-migrate title="Import, scaffold and migrate" path="docs/reference/operations.md" lines=128:130
@source cli-exit title="Exit status and refusals" path="docs/reference/command-line.md" lines=40:57
@source ops-rows title="Rows, placement and channels" path="docs/reference/operations.md" lines=147:166
@source ops-overlap title="A layout never overlaps" path="docs/reference/operations.md" lines=168:194
@source ops-gates title="The four balance gates" path="docs/reference/operations.md" lines=203:203
@source ops-page title="The generated page" path="docs/reference/operations.md" lines=278:288
@source ops-page-grid title="The page's diagrams on the same grid" path="docs/reference/operations.md" lines=289:299
@source ops-overview title="The overview" path="docs/reference/operations.md" lines=353:376
@source ops-guide title="The guide" path="docs/reference/operations.md" lines=377:422
@source ops-guide-clone title="Sources verified at the revision" path="docs/reference/operations.md" lines=398:407
@source ops-scaffold title="A starting guide" path="docs/reference/operations.md" lines=416:420
@source ops-delivery title="The delivery's files" path="docs/reference/operations.md" lines=425:441
@source ops-manifest title="The manifest" path="docs/reference/operations.md" lines=447:465
@source ops-accept title="archpub accept" path="docs/reference/operations.md" lines=471:478
@source ops-publish title="archpub publish" path="docs/reference/operations.md" lines=495:499
@source readme-layout title="Layout is a grid" path="README.md" lines=63:65
@source build-prepare title="One build's route" path="src/build.mjs" lines=168:288
@source overview-warnings title="What a check warns of on the overview" path="src/build.mjs" lines=130:171
@source overview-unreached title="A view the overview does not reach" path="src/build.mjs" lines=279:288
@source build-artifacts title="Every artifact's digest" path="src/build.mjs" lines=423:440
@source manifest-record title="The manifest record" path="src/manifest.mjs" lines=103:168
@source build-rename title="Renamed into place" path="src/build.mjs" lines=547:562
@source load-top title="The model's fields" path="src/model/schema.json" lines=7:17
@source load-problems title="Every problem in one pass" path="src/model/load.mjs" lines=63:74
@source load-files title="Claims and cited files" path="src/model/load.mjs" lines=166:204
@source load-version title="A version 1 model" path="src/model/load.mjs" lines=206:216
@source load-views title="Tiers or members" path="src/model/load.mjs" lines=420:453
@source model-composition title="A view's composition" path="docs/reference/model.md" lines=538:551
@source paths-coverage title="Checking the coverage scope" path="src/model/paths.mjs" lines=45:85
@source git-read title="Read-only Git" path="src/sources/git.mjs" lines=8:31
@source git-commit title="The pinned commit" path="src/sources/git.mjs" lines=68:78
@source scope-glob title="Globs matched by Git" path="src/sources/scope.mjs" lines=29:51
@source scope-at title="The scope at a commit" path="src/sources/scope.mjs" lines=83:126
@source bind-owner title="The most specific claim" path="src/sources/bind.mjs" lines=201:206
@source bind-refuse title="files_unresolved" path="src/sources/bind.mjs" lines=230:249
@source bind-read title="One batch of digests" path="src/sources/bind.mjs" lines=250:267
@source views-plan title="Planning the views" path="src/plan/views.mjs" lines=225:254
@source views-undrawn title="What no view draws" path="src/plan/views.mjs" lines=254:272
@source views-admit title="Admitting every view" path="src/plan/views.mjs" lines=298:320
@source guide-read title="Reading the draft" path="src/map/guide.mjs" lines=156:187
@source guide-page title="The draft as the page" path="src/map/guide.mjs" lines=204:274
@source guide-clone title="A temporary clone" path="src/map/guide.mjs" lines=343:370
@source explainer-page title="One panel per view" path="src/map/explainer.mjs" lines=208:226
@source explainer-deliver title="Finalizing with Archify" path="src/map/explainer.mjs" lines=445:456
@source page-held title="The page Archify wrote, held for the delivery" path="src/map/explainer.mjs" lines=289:383
@source typeset-version title="Typst 0.15.1" path="src/overview/typeset.mjs" lines=46:63
@source typeset-stage title="Staging the class, the drawing and the model" path="src/overview/typeset.mjs" lines=102:128
@source typeset-problems title="Typst's diagnostics as refusals" path="src/overview/typeset.mjs" lines=179:215
@source overview-check title="Checking the overview before the plates set it" path="src/overview/typeset.mjs" lines=217:281
@source overview-read title="Reading the overview a model states" path="src/model/overview.mjs" lines=86:163
@source overview-forms title="What a statement may hold" path="src/model/overview.mjs" lines=1:10
@source drawn-layout title="How the page is laid out" path="src/overview/drawn.typ" lines=3:11
@source drawn-fit title="A page at two spacings" path="src/overview/drawn.typ" lines=757:776
@source contract-plate-floor title="The plate quality floor" path="docs/reference/product-contract.md" lines=167:173
@source ops-plate title="A plate" path="docs/reference/operations.md" lines=196:199
@source ops-reading title="A plate's width and reading" path="docs/reference/operations.md" lines=214:221
@source ops-edition title="The plates" path="docs/reference/operations.md" lines=223:242
@source house-reading title="What a plate's reading does when it is too tall" path="src/overview/house.typ" lines=759:794
@source ops-edition-text title="Text, dates and page images" path="docs/reference/operations.md" lines=244:275
@source ops-refusal-paths title="Where a refusal points" path="docs/reference/refusals.md" lines=17:19
@source plates-compositions title="Every composition a plate tries" path="src/poster/compose/plates.mjs" lines=147:202
@source plates-line-warnings title="What a build says of its plates' lines" path="src/poster/compose/plates.mjs" lines=43:90
@source plates-admit title="A view the body admits" path="src/poster/compose/plates.mjs" lines=87:100
@source plates-gates title="Gates recorded, not refused" path="src/poster/compose/gates.mjs" lines=4:27
@source ops-fill title="The figure and its region" path="docs/reference/compositions.md" lines=15:43
@source ops-matrix title="A matrix" path="docs/reference/compositions.md" lines=94:100
@source balance-band title="A blank band" path="src/poster/balance.mjs" lines=122:123
@source ops-radial title="A radial figure" path="docs/reference/compositions.md" lines=101:105
@source ops-spine title="A spine" path="docs/reference/compositions.md" lines=106:120
@source ops-trunk title="A trunk into one card" path="docs/reference/compositions.md" lines=58:64
@source ops-notes title="Part notes" path="docs/reference/compositions.md" lines=66:82
@source matrix-heads title="The cards that head a matrix's rows" path="src/poster/compose/matrix-draw.mjs" lines=186:189
@source measure-slant title="Wires across, down and at a slant" path="src/layout/measure.mjs" lines=1:7
@source edition-typeset title="One pass, one PDF" path="src/plates/typeset.mjs" lines=24:28
@source edition-images title="The page images" path="src/plates/typeset.mjs" lines=156:177
@source edition-width title="The default width" path="src/delivery.json" lines=3:3
@source edition-figures title="Each plate's figure files" path="src/plates/typeset.mjs" lines=178:218
@source checks-boxes title="Text inside and apart" path="src/overview/checks.mjs" lines=4:58
@source checks-lines title="Text clear of lines and rings" path="src/overview/checks.mjs" lines=101:145
@source glyphs-overview title="A character no bundled face draws" path="src/overview/glyphs.mjs" lines=33:49
@source edition-overview title="The overview set in the plates" path="src/plates/typeset.mjs" lines=83:96
@source supply-verify title="Supplies verified by digest" path="src/supply.mjs" lines=21:39
@source delivery-verify title="Verifying a delivery" path="src/delivery.mjs" lines=25:54
@source delivery-compare title="Comparing two deliveries" path="src/delivery.mjs" lines=81:134
@source evidence-table title="The evidence table" path="src/pinned/evidence.mjs" lines=21:67
@source data-format title="The data's format in one schema" path="src/pinned/format.mjs" lines=3:10
@source guide-pinned title="The guide read at the pin" path="src/projection.mjs" lines=58:95
@source delivery-names title="An id that names two files alike" path="src/projection.mjs" lines=36:56
@source facts-edition title="The plates' measured facts" path="src/facts/plates.mjs" lines=5:10
@source delivery-accept title="Recording an acceptance" path="src/delivery.mjs" lines=179:247
@source delivery-publish title="Publishing a copy" path="src/delivery.mjs" lines=346:387
@source worklist-fates title="What became of each file" path="src/sources/worklist.mjs" lines=5:12
@source worklist-citation title="How a cited range fares" path="src/sources/worklist.mjs" lines=63:67
@source worklist-repin title="The worklist" path="src/sources/worklist.mjs" lines=97:110
@source model-smallest title="A minimal model" path="docs/reference/model.md" lines=26:28
@source model-minimal title="The smallest model" path="docs/reference/model.md" lines=33:58
@source changelog-first title="The first release" path="CHANGELOG.md" lines=2167:2173
@source changelog-040 title="The 0.4.0 release" path="CHANGELOG.md" lines=1587:1592
@source changelog-0250 title="The 0.29.0 release" path="CHANGELOG.md" lines=454:494
@source changelog-0300 title="The 0.30.0 release" path="CHANGELOG.md" lines=309:333
@source changelog-0311 title="The 0.31.1 release" path="CHANGELOG.md" lines=54:63
@source changelog-0310 title="The 0.31.0 release" path="CHANGELOG.md" lines=65:308
@source model-cards title="Every part is one card" path="docs/reference/model.md" lines=377:391
@source model-ages title="The four age bands" path="docs/reference/model.md" lines=409:415
@source model-count title="The number of cited files" path="docs/reference/model.md" lines=417:424
@source model-palette title="Built-in palettes and a model's own" path="docs/reference/model.md" lines=453:466
@source model-palette-rules title="The rules a palette must pass" path="docs/reference/model.md" lines=478:489
@source model-no-strip title="When a card has no strip" path="docs/reference/model.md" lines=377:384
@source model-palette-overview title="The overview in the same palette" path="docs/reference/model.md" lines=484:485
@source ops-strip-box title="A card's box" path="docs/reference/operations.md" lines=211:212
@source ops-acceptance-scope title="What acceptance establishes" path="docs/reference/operations.md" lines=479:480
@source ops-colophon title="The colophon page" path="docs/reference/operations.md" lines=482:501
@source ops-statement title="The acceptance record" path="docs/reference/operations.md" lines=502:508
@source ops-sign title="Signing the record" path="docs/reference/operations.md" lines=509:513
@source ops-verify title="archpub verify" path="docs/reference/operations.md" lines=514:530
@source ops-earlier-records title="Records of earlier releases" path="docs/reference/operations.md" lines=531:533
@source manifest-version title="Manifest version 11" path="src/manifest.mjs" lines=22:22
@source style-choice title="Choosing the plates' style" path="src/style.mjs" lines=24:41
@source ages-bands title="The same bands for every delivery" path="src/facts/ages.mjs" lines=1:10
@source bind-times title="Each file's last change" path="src/sources/bind.mjs" lines=78:94
@source edition-read title="Reading the palette" path="src/model/palette.mjs" lines=277:310
@source strip-marks title="What a strip shows" path="src/poster/strip.mjs" lines=6:15
@source strip-lengths title="One strip length for the plates" path="docs/reference/model.md" lines=397:399
@source delivery-statement title="An in-toto Statement" path="src/delivery.mjs" lines=12:19
@source delivery-sign title="Signing the record's exact bytes" path="src/delivery.mjs" lines=162:170
@source delivery-check title="Verifying an acceptance" path="src/delivery.mjs" lines=325:344
@source colophon-page title="What the colophon page sets" path="src/plates/colophon.mjs" lines=46:86
@source ops-key-line title="The key's line" path="docs/reference/operations.md" lines=254:256
@source ops-title-block title="A plate's title block" path="docs/reference/operations.md" lines=246:254
@source house-key title="A key set by its baseline" path="src/overview/house.typ" lines=766:770
@source strip-key title="The key where strips are drawn" path="src/poster/strip.mjs" lines=207:213
@source strip-hub title="The hub's line in the key" path="src/poster/strip.mjs" lines=255:258
@source words-leads title="The words beside the hub's line" path="src/locale.mjs" lines=121:121
@source locale-unspaced title="Languages written without word spaces" path="src/locale.mjs" lines=317:324
@source text-paragraph title="A detail wrapped as a paragraph" path="src/poster/text.mjs" lines=347:351
@source spread-lines title="Which details are spread" path="src/poster/spread.mjs" lines=3:9
@source spread-limit title="The slack a spread line closes" path="src/breaks.mjs" lines=85:95
@source text-kerning title="The house faces with their kerning" path="src/poster/text.mjs" lines=17:24
@source house-faces title="The house faces" path="src/house.json" lines=45:50
@source kerning-read title="Pair kerning read from the face" path="src/poster/kerning.mjs" lines=1:5

## What does a model hold, and when is it refused? {#p-model}

An author writes the model; `archpub import likec4` writes one from a LikeC4 workspace, and `archpub migrate` from a model of an earlier version.[](source:model-meaning)[](source:ops-migrate) The loader reports every problem with its JSON path in one pass, and nothing is built from an invalid model.[](source:load-problems)

The smallest model the schema accepts has three components, two relations and their kinds.[](source:model-smallest)[](source:model-minimal) It builds, but its plate leaves most of the plates' body blank.[](source:model-smallest)

@code id=minimal-model source=model-minimal language=json

@diagram class id=model-map source=model.class.json

@steps id=model-steps
| step-model-file | model.json | Requires `format`, `version` 5, `id`, `title`, `question`, `components` and `relations`; `overview` states the overview page, `guide` names a draft by its path from the model, and `style` names the style file beside it.[](source:load-top)[](source:model-fields) The style file states the page style, the palette and each kind's icon.[](source:edition-read) | model-map | model-file |
| step-model-components | components[] | Each claims the paths it owns: a directory ending in `/`, or one file. No path is claimed twice.[](source:load-files)[](source:model-claims) | model-map | model-components |
| step-model-relations | relations[] | Each connects two components and cites single files as its evidence.[](source:load-files) | model-map | model-relations |
| step-model-views | views[] | Each declares exactly one of `tiers` or `members`.[](source:load-views)[](source:model-views) It may name its plate's `composition`: `tiers`, `matrix`, `radial` or `spine`.[](source:model-composition) Any other value is refused with `model_composition_invalid`.[](source:load-views) | model-map | model-views |
| step-model-coverage | coverage{} | Names the paths the model describes and those it leaves out, each with a reason; a path may be a glob.[](source:paths-coverage)[](source:model-coverage) | model-map | model-coverage |

@facts
| Version 1 or 2 model | Refused with the command that converts it.[](source:load-version)[](source:model-version-one) |
| Unknown field | Refused, so a misspelt field never disappears silently.[](source:model-unknown) |
| A version 4 model's `palette`, an `edition` object or a kind's `icon` | Refused with `model_field_unknown`, and an unknown palette with `model_palette_unknown`, at its JSON path in the style file.[](source:edition-read) |
| An id of `model` or `colophon` | Refused with `delivery_name_taken`, since two files of the delivery would share one name; `manifest` and `acceptance` are accepted.[](source:delivery-names) |
| Invalid model | Exit status 1, with each problem's code, JSON path and message.[](source:cli-exit) |

## How does each file find its owner at the pinned revision? {#p-files}

With `--repo`, a build reads each file through Git at the model's revision. It never fetches, prompts or changes the checkout.[](source:model-repo)[](source:git-read)

@sequence id=bind-flow title="Binding the model's files at its revision"
| actor bind-builder | Delivery builder | backend | source:build-prepare |
| actor bind-files | File binding | security | source:bind-owner |
| actor bind-git | Git object store | database | source:git-read |
| phase | Resolve |
| bind-builder | bind-files | bind the files |
| bind-files | bind-git | rev-parse the revision |
| bind-git | bind-files | the pinned commit | return |
| phase | Scope and own |
| bind-files | bind-git | ls-tree at the commit |
| bind-git | bind-files | every tracked file | return |
| bind-files | bind-git | diff-tree for each glob |
| bind-git | bind-files | the files it matches | return |
| phase | Read |
| bind-files | bind-git | cat-file --batch |
| bind-git | bind-files | owned and cited files | return |
| bind-files | bind-git | log --name-only |
| bind-git | bind-files | each file's last change | return |
| bind-files | bind-builder | digests, sizes, dates, owners | return |

@steps id=bind-steps
| step-bind-commit | File binding | Resolves the model's revision to a commit; a checkout that lacks it is refused.[](source:git-commit) | bind-flow | bind-files | | bind-builder-to-bind-files-1,bind-files-to-bind-git-1,bind-git-to-bind-files-1 |
| step-bind-scope | Git object store | Lists every tracked file at that commit, and matches each glob with Git's own pathspec, case-sensitively.[](source:scope-at)[](source:scope-glob) | bind-flow | bind-git | | bind-files-to-bind-git-2,bind-git-to-bind-files-2,bind-files-to-bind-git-3,bind-git-to-bind-files-3 |
| step-bind-owner | File binding | Gives each file in the scope to the claim of the file itself, or else to the deepest claimed directory that holds it.[](source:bind-owner)[](source:model-claims) | bind-flow | bind-files |
| step-bind-refuse | File binding | A claim that owns no file, or a relation file the commit lacks, refuses the build with `files_unresolved`.[](source:bind-refuse) | bind-flow | bind-files |
| step-bind-read | Delivery builder | Every owned and cited file is read in one batch and recorded with its SHA-256, size, last change, owner and citing relations.[](source:bind-read) One read of the history dates each file; a shallow clone is refused with `source_history_unavailable`.[](source:bind-times) | bind-flow | bind-builder | | bind-files-to-bind-git-4,bind-git-to-bind-files-4,bind-files-to-bind-git-5,bind-git-to-bind-files-5,bind-files-to-bind-builder-1 |

In this work, one component claims `src/map/` and another claims `src/map/guide.mjs`. The second claim is more specific, so it owns that file whatever order the claims take.[](source:model-claims)

## Which views does a build draw? {#p-plan}

Each view is drawn as one plate of the plates. The plan keeps a view only when a plate can lay it out.[](source:model-views)[](source:views-admit)

@diagram workflow id=plan-flow source=plan.workflow.json

@steps id=plan-steps
| step-plan-declared | Views declared? | A model that declares views gets those views, in their order.[](source:views-plan)[](source:model-views-plan) | plan-flow | plan-declared |
| step-plan-admit | Admit each declared view | Each view must lay out in the plates' body; the refusal names every view that does not.[](source:views-admit) | plan-flow | plan-admit |
| step-plan-whole | One view of every component | Without declared views, the publisher first tries one view that draws the whole model.[](source:views-plan) | plan-flow | plan-whole |
| step-plan-groups | Groups declared? | A model too large for one plate is drawn as one card per group, then one view per group.[](source:model-groups) | plan-flow | plan-groups |
| step-plan-refused | Plan refused | Without groups, the build stops with `plan_requires_structure` and asks for groups or views.[](source:views-plan) | plan-flow | plan-refused |

`archpub check` also lists the components and relations that no planned view draws. It reports them and never refuses the model for them.[](source:views-undrawn)[](source:contract-counts) It also reports the counts of the data a build would write, which `--json` carries under `data`.[](source:ops-check)[](source:ops-manifest)

## How is a view laid out without an overlap? {#p-layout}

Plates and the page's diagrams use one grid. The figures of a work share one type step, the page uses Archify's text metrics.[](source:readme-layout)[](source:ops-plate)[](source:ops-page-grid)

On plates every card of a work has one width. It is as wide as the widest name, kind or strip of the work asks, and no wider than a column. The page's diagram cards share one width. A card is a box, so placement and every gate run on boxes.[](source:ops-strip-box)

@diagram architecture id=layout-map source=layout.architecture.json

@steps id=layout-steps
| step-lay-rows | Rows | Declared tiers are the rows, in order. Otherwise rows follow the relations — every relation points down or stays within one row. A plate also weighs rows sought for the wires that cross fewest, in which some relations point up.[](source:ops-rows) | layout-map | lay-rows |
| step-lay-placement | Placement | Places the cards in their rows exactly, with the fewest weighted crossings, bends and unused columns.[](source:ops-rows) Two columns stand 4.5 ems of a name apart so that the wires between them have a way.[](source:ops-fill) | layout-map | lay-placement |
| step-lay-wires | Wires | Run the relations between rows as buses, corridors, lanes beside the cards and straight arrows. On plates, relations that converge on one card may share a trunk.[](source:ops-rows)[](source:ops-trunk) | layout-map | lay-wires |
| step-lay-solver | Channel solver | Gives each channel the routing with the fewest crossings, then, on plates, the fewest route defects.[](source:ops-overlap) | layout-map | lay-solver |
| step-lay-measure | Neatness measure | In tiers, a diagonal, a shared segment, a wire through a card or a touching label rejects that layout.[](source:ops-overlap) A radial figure's slanting lines are measured by the same spacings along their own lines.[](source:measure-slant) | layout-map | lay-measure |

@callout level=note title="Refused, never shrunk"
| A view is refused only when the region does not hold it at the least type step. Text is never shrunk, and nothing is cropped.[](source:readme-layout)[](source:contract-layout-floor) |

## How does a view become a plate, and the plates a PDF? {#p-edition}

Each view is one plate: a figure laid out for the region its page gives every figure, with no text below 14 px.[](source:ops-plate) Typst 0.15.1 typesets the plates with the house class into one PDF of 1600 × 900 point pages.[](source:ops-edition)[](source:ops-needs)

A plate draws each part as one card: its name, the strip of the files it owns and its kind beside the kind's icon.[](source:model-cards) With a checkout, the strip's length is the size of the files its part owns, on one scale across every plate; a part's details and the number and size of its files stand in its note beside the figure.[](source:model-cards)[](source:model-no-strip) The style file may name a palette, a built-in one or the model's own.[](source:model-cards) The sizes and age bands are measured once, before any view is planned, and every plate reads them.[](source:facts-edition)

@diagram workflow id=edition-flow source=edition.workflow.json

@steps id=edition-steps
| step-ed-compose | Compose each view | The figures of a work share one type step and one card; a plate's rows and columns are chosen from its parts and relations before its words, so the languages of a work share one figure.[](source:plates-compositions)[](source:ops-fill) A plate weighs its arrangements by the wires that cross, routes read as another's, wires that run round the outside and turns. It also weighs the largest blank rectangle and channels drawn out by too few rows. It takes the one that costs its reader least.[](source:ops-fill) A card holds no details; they stand in its note beside the figure.[](source:model-cards)[](source:ops-strip-box) | edition-flow | ed-compose |
| step-ed-fits | Laid out in the body? | A view the region does not hold at the least type step is refused with `plate_unfittable`; its text is never shrunk.[](source:plates-admit)[](source:contract-plate-floor) With strips, the plates draw their largest part 10.5 ems of a card's name long, at the work's own type step.[](source:strip-lengths) | edition-flow | ed-fits |
| step-ed-width | Figure and reading | A plate's figure takes three quarters of the body's width. The column beside it takes the remaining quarter less a gutter of 40 points. The view's summary and its parts' notes stand in that column.[](source:ops-reading)[](source:ops-fill) A view that says nothing leaves the column blank.[](source:ops-notes) | edition-flow | ed-width |
| step-ed-gates | Measure four gates | Its largest blank rectangle, blank bands, holes and centre of mass are measured. A missed gate is recorded for the reviewer, not refused.[](source:plates-gates)[](source:ops-gates) A matrix's rules count as lines there, so a ruled empty cell is not blank, though a band crossed only by rules still is.[](source:ops-matrix)[](source:balance-band) | edition-flow | ed-gates |
| step-ed-typeset | Typeset in one pass | The house class sets every page into one PDF that conforms to PDF/A-3a and PDF/UA-1. They are the title page, contents, reading page, overview, every plate and the repository's structure page. Then come the opened part page, the history in time page, the change between two pins page and an index.[](source:edition-typeset)[](source:ops-edition) The contents link to the overview and to every plate, and each plate's head links back to the overview. The index gives each part a short paragraph of its kind, details, relations and paths. Its plates, related parts and paths are links.[](source:ops-edition) | edition-flow | ed-typeset |
| step-ed-text | Text as measured? | A run Typst sets wider than the engine measured it is refused with `plates_text_wider`. So is a note's line wider than its column. A title longer than its line is refused with `plates_title_too_long`.[](source:ops-edition-text) A summary taller than the body is refused with `plates_reading_too_long`.[](source:house-reading) | edition-flow | ed-text |
| step-ed-images | PDF and page images | Typst renders the overview's and each plate's page as PNG at each width, 3840 px unless the build names others.[](source:edition-images)[](source:edition-width)[](source:ops-edition-text) It also sets each plate's figure and key alone, as a PNG on a transparent ground and as an SVG.[](source:edition-figures)[](source:ops-delivery) | edition-flow | ed-images |
| step-ed-refused | Plates refused | A plate's refusal names its view, and a Typst refusal the line Typst reported.[](source:ops-refusal-paths)[](source:typeset-problems) | edition-flow | ed-refused |

The manifest records each plate's `names`, the size its names are set at in points, in place of the figure's share of the body. It also records its `composition` as a `grid` or a `kind`, whether its rows were `arranged`, its reading, its figure files and the gates it misses.[](source:ops-manifest) Where notes stand beside the figure, the summary heads them and the reading is `notes`.[](source:ops-reading)

The summary and a note for each part that states a detail stand in the column beside the figure; the notes take the text size or the least smaller one at which the column holds them with every detail, and a detail is never cut. Notes the column does not hold are left out, the summary stands alone and the build reports `plate_notes_unset`.[](source:ops-notes)[](source:ops-reading)

A view that says nothing leaves the column blank: neither its figure's region nor its step changes with what stands beside it.[](source:ops-notes)

A view that names no composition is drawn in rows; no rule chooses one for the author.[](source:model-composition) A named composition is drawn in the same region at a type step of its own, with the same words beside it. It leaves the step of the views in rows to them.[](source:ops-matrix) A named composition that cannot be drawn is drawn in rows, with the warning `plate_composition_unfitted`.[](source:model-composition)

@facts id=composition-facts
| Further rows | Every card of a work has one width and every card of a row one height; no card is stretched to fill the body, and the room a figure leaves goes between its columns and rows.[](source:ops-fill)[](source:contract-layout-floor) A view that declares no tiers is also set on rows sought for the wires that cross fewest, in which some relations point up.[](source:ops-fill) |
| Trunk | Where at least three relations that no bus takes enter one card from one side, those from its adjacent row may run on a trunk.[](source:ops-trunk) Two or more of one status share one bar, one stem and one arrowhead into the card, each label on its own branch.[](source:ops-trunk) A plate lays each such set of rows out with the trunk and without it, and prefers the plain wires where both wire alike.[](source:ops-trunk) |
| Part notes | The column beside the figure carries a note for each part that states a detail. The note gives its name, the number and size of the files it owns, and its details.[](source:ops-notes) A disc on the part's card carries the note's number, in reading order.[](source:ops-notes) Notes the column does not hold are left out, the summary stands alone and the build reports `plate_notes_unset`; a detail is never cut.[](source:ops-notes) A page that keys its figure or schedules its parts itself, such as `swiss`, `notebook` and `drawing`, sets its own words and no notes.[](source:ops-notes) |
| Radial figure | It sets the part related to the most others in the middle and the others round it, its lines straight at any slant.[](source:ops-radial) A radial figure needs a part at its centre with at least two others; a centre outside the repository is not drawn.[](source:model-composition)[](source:ops-radial) |
| Spine | It folds the view's main path into two or three rows read left to right and back, each other part beside the station it relates to most.[](source:ops-spine) A spine needs a main path that follows its relations' direction through parts inside the repository but for its two ends; the path is sought among at most 200,000 partial paths.[](source:model-composition) Each relation from a station to the next is as heavy as one into the hub, and the key names it the main path.[](source:ops-spine) |
| Matrix | A matrix is a view's named composition. Each part has a row and a column, in the order its relations flow, sources first and the parts of a cycle together.[](source:ops-matrix) Each part heads a row as a compact card with its strip, and names a column.[](source:matrix-heads) A cell holds the label of the relations from one part to another.[](source:ops-matrix) |

@facts
| Strip | One segment per file the part owns, as wide as its share of the part's bytes. The plates draw their largest part 10.5 ems of a card's name long, at the work's own type step. So every strip stands within its card and all are read on one scale.[](source:strip-marks)[](source:strip-lengths) A build without a checkout, or a model that claims no files, draws every card without a strip and raises no warning.[](source:model-no-strip) |
| Age bands | Each segment takes the dye of its file's age band. The bands count back from the pin: changed within a week, over a week and within 30 days, over 30 days and within 90 days, and earlier. Every delivery uses the same four bands.[](source:model-ages)[](source:ages-bands) |
| Count | Where the plates draw strips, every relation's line carries the number of files it cites, near its source. The build checks that a cited file exists, not that it proves the relation.[](source:model-count) A count with no clear place along its line raises the warning `citation_count_touches`, and the plate is still built.[](source:plates-line-warnings) |
| `style.palette` | Indigo by default; persimmon, soot, patina, gromwell, lavender, chestnut and kariyasu are built in. A palette of the model's own must pass rules of contrast, lightness, chroma and hue, or is refused with `model_palette_rejected`.[](source:model-palette)[](source:model-palette-rules) |

The plates set each plate's runs where the engine measured them, with the faces' kerning, and the plate's key under the body.[](source:ops-edition-text)

@facts id=edition-text-facts
| Key | Each plate has a key of what its figure shows and a card does not say, and it lists no kind.[](source:ops-edition) It is set by its baseline, at 850 points on every plate, with each mark centred on the middle of its label. A key wider than the body takes a second line, and one that two lines do not hold is refused with `plates_key_too_long`.[](source:ops-key-line)[](source:house-key) |
| Title block | Each plate's foot is a drawing sheet's title block, its labels in the plates' language and a field the work does not state left out.[](source:ops-title-block) It names the work and its release, the plate among how many and its title, the commit and its date, the editors, the language and the licence.[](source:ops-title-block) At its right end, every part the plates draw stands as a small square under the first plate that draws it, this plate's parts inked.[](source:ops-title-block) One wider than the body is refused with `plates_title_block_too_long`.[](source:ops-title-block) |
| Hub | Where the plates draw strips, a plate's key shows the hub its view's relations lead to. Its sample is a line as heavy as the hub's lines, with their arrowhead, and its label says which part the heavy lines lead to.[](source:strip-key)[](source:strip-hub)[](source:words-leads) Relations into the hub are drawn twice as heavy.[](source:model-count) |
| Details | Chinese, in either script, is written without spaces between words, so a Chinese delivery sets a part's details as a justified paragraph. They break wherever the script allows, and a last line of one character takes the unit before it.[](source:locale-unspaced)[](source:text-paragraph) |
| Spread lines | Each line of a detail but its last is spread to the measure the details wrap to. A line whose slack is more than a tenth of an em for each place it opens stays flush left. So do details in every other language.[](source:spread-lines)[](source:spread-limit) |
| Kerning | The engine measures Source Sans 3 and Source Serif 4 with their own pair kerning, as Typst sets them. A plate's title, set in the display face Source Serif 4 Subhead, is measured so too.[](source:text-kerning)[](source:house-faces)[](source:ops-edition-text) The font reader does not read the lookups where the two faces keep it, so the engine reads the pairs from each face's GPOS table.[](source:kerning-read) |

## How is the page made and checked? {#p-page}

The page is one standalone `<model id>.html`, delivered by the vendored Archify 3.3.5.[](source:ops-needs) When the model names a draft in `guide`, that draft is the page.[](source:contract-guide)[](source:ops-guide)

@sequence id=page-flow title="The author's draft, checked and delivered"
| actor page-guide | Guide | backend | source:guide-page |
| actor page-clone | Temporary clone | database | source:guide-clone |
| actor page-archify | Vendored Archify | security | source:explainer-deliver |
| phase | Validate and deliver |
| page-guide | page-clone | clone at the model's revision |
| page-guide | page-archify | finalize, strict writing | emphasis |
| page-archify | page-clone | verify each cited range |
| page-archify | page-guide | the page, held | return |
| phase | Refused |
| page-guide | page-archify | validate alone |
| page-archify | page-guide | every finding | return |

@steps id=page-steps
| step-page-read | Guide | Reads the draft and each file its `@diagram`, `@chart` and `@image` lines name; a link, another path or a missing file is refused.[](source:guide-read)[](source:ops-guide) The guide is read whichever media are built. With `--repo`, a path it cites that is no file at the pin is refused with `guide_file_missing`. A cited range that is not lines of its file there is refused with `guide_range_missing`.[](source:guide-pinned) Before Archify reads the draft, the publisher lays out each of its diagrams, and refuses a diagram file that states a field it sets.[](source:guide-read)[](source:ops-guide) | page-flow | page-guide |
| step-page-repo | Guide | A draft that names another repository URL or revision than the model is refused.[](source:guide-page) | page-flow | page-guide |
| step-page-clone | Temporary clone | Shares the checkout's objects, with `origin` at the model's URL and `HEAD` at its revision, and is removed after use.[](source:guide-clone)[](source:ops-guide-clone) | page-flow | page-clone | | page-guide-to-page-clone-1 |
| step-page-validate | Vendored Archify | Validates the author's draft as written at the build's quality, with writing checks strict at showcase and warnings at standard; the publisher then composes the page under the model's spine and Archify delivers the composed page with writing checks off.[](source:guide-page)[](source:ops-guide-clone) | page-flow | page-archify | | page-guide-to-page-archify-1,page-archify-to-page-clone-1 |
| step-page-deliver | Vendored Archify | In the same run, Archify writes the page as one standalone `<model id>.html`.[](source:explainer-deliver) The publisher reads its bytes back against the model and refuses a page that does not carry the spine with `page_model_mismatch`, every failed check named; it keeps those bytes and writes them into the delivery unchanged.[](source:page-held) The draft and Archify's receipts stay out of the delivery.[](source:explainer-deliver) | page-flow | page-archify | | page-archify-to-page-guide-1 |
| step-page-refused | Vendored Archify | Only when Archify refuses the page does the build validate the draft again by itself, so the refusal names every finding. `archpub check` only validates and delivers nothing.[](source:guide-page)[](source:build-prepare) | page-flow | page-archify | | page-guide-to-page-archify-2,page-archify-to-page-guide-2 |

Without a draft, the publisher writes one panel per view, each with a native diagram laid out on the same grid.[](source:ops-page)[](source:explainer-page) `archpub scaffold guide` writes that page as a starting draft.[](source:ops-scaffold)

## How is the overview drawn, checked and set in the plates? {#p-overview}

The overview is one 16:9 page, and the plates set it after the contents and the reading page. The model states what the page says in four fields: `claim`, `lead`, a `course` of steps and optional `blocks`. No field carries a position, a size or a type.[](source:model-overview)[](source:overview-read) The publisher draws the page with the house class, in the plates' palette.[](source:drawn-layout)[](source:model-palette-overview)

@diagram workflow id=overview-flow source=overview.workflow.json

@steps id=overview-steps
| step-ov-statement | Statement valid? | A block is a further course, a list, a table, a group of lists or a headed text.[](source:overview-forms) The loader refuses a file name in `overview` with `model_overview_composition_retired`. A statement the form does not allow is refused with `model_overview_invalid` at its JSON path.[](source:overview-read) | overview-flow | ov-statement |
| step-ov-typst | Typst 0.15.1 on the path? | Any other version is refused, since the overview's bytes depend on it.[](source:typeset-version) | overview-flow | ov-typst |
| step-ov-stage | Stage and draw | Copies the house class, the drawing, the shared names table, the tokens in the plates' palette and the model into one root. Typst may not leave that root.[](source:typeset-stage)[](source:ops-overview) The course runs across the first band, and the blocks follow in the order stated. They are packed into rows of halves and thirds to the least height over the whole page. A block may stand in a half beside any other, and three stand in thirds only when all three are lists or texts. The lead is set within two thirds of the live width (1000 pt).[](source:ops-overview) A page too tall at the house's spacing is set closer, with narrower gaps at the same sizes. One too tall at both is refused with `overview_too_tall`, naming the first block that does not fit.[](source:drawn-fit)[](source:ops-overview) | overview-flow | ov-stage |
| step-ov-boxes | Read boxes and lines | Typst hands back each text's box and every line and ring it drew.[](source:overview-check) | overview-flow | ov-boxes |
| step-ov-check | Text inside and clear? | Text stays 48 pt from either side and 16 pt from the top and the bottom, over no other text and under no line or ring.[](source:checks-boxes)[](source:checks-lines)[](source:ops-overview) A character no bundled face draws is refused with `overview_glyph_missing`.[](source:glyphs-overview) | overview-flow | ov-check |
| step-ov-compile | Set in the plates | Only then do the plates set the page in place, its text still text.[](source:edition-overview)[](source:ops-overview) Its page is delivered as `images/overview.png`, and at each other `--png` width as `images/overview-<width>.png`; a drawing sheet's overview carries the zone frame and no foot line.[](source:ops-overview) A step or a block that names a view is followed by that view's plate number, a link in the plates.[](source:ops-overview) The plates refuse with `overview_view_unreached` a view that nothing on the page names, and a check warns with `overview_line_loose` of a line left short of its measure.[](source:overview-unreached)[](source:overview-warnings) | overview-flow | ov-compile |
| step-ov-refused | Overview refused | A refusal names its code, such as `overview_text_outside`, `overview_text_overlap` or `overview_text_over_line`, with the text and where it stands.[](source:checks-boxes)[](source:checks-lines) A Typst warning is refused as well.[](source:typeset-problems) | overview-flow | ov-refused |

## What does the manifest bind? {#p-manifest}

A delivery lays out each thing by kind: the plates as `<model id>.pdf`, the page as `<model id>.html` and `manifest.json` at its top; in `images/`, the overview's page as `overview.png` and each plate's page as `NN-<view>.png`; in `figures/`, each plate's figure and key alone as `NN-<view>.png` and `.svg`; and in `data/`, the model as `model.json`, the data as `<model id>.json` and the reader file as `<model id>.md`.[](source:ops-delivery) The manifest holds no host path or user name, and the plates are dated by the revision's commit. The same model and version rebuild every byte on one platform.[](source:ops-manifest)[](source:contract-bytes)

Acceptance later writes `acceptance.json`, `colophon.pdf` and, when the reviewer signs, `acceptance.sig` beside them. None of the three is in the manifest, and no artifact changes.[](source:ops-delivery)[](source:ops-accept)

@diagram erd id=manifest-erd source=manifest.erd.json

@steps id=manifest-steps
| step-mf-manifest | manifest.json | Version 11. Names the publisher's version, the model's file, digest and size, the quality, the media and the style file. Its `sources` holds the binding's state and the count of its files.[](source:manifest-record)[](source:manifest-version) | manifest-erd | erd-manifest |
| step-mf-evidence | data | The evidence table stands once, in the data, which the manifest names under `data` with its counts. Each row is one path the model claims or cites, or only the guide cites. It holds the path's state, digest, size, last change, owner, citing relations and cited ranges.[](source:evidence-table)[](source:ops-manifest) The rows of owned and cited files are the build's lock.[](source:model-repo) | manifest-erd | erd-evidence |
| step-mf-supplies | supplies{} | The digest of each bundled supply the build ran, each checked against its own supply manifest.[](source:manifest-record)[](source:supply-verify) | manifest-erd | erd-supplies |
| step-mf-artifacts | artifacts[] | The path, size and SHA-256 of every file in the delivery.[](source:build-artifacts) | manifest-erd | erd-artifacts |
| step-mf-acceptance | acceptance.json | Written at acceptance: an in-toto Statement whose subjects are the manifest and the colophon page, each by its SHA-256.[](source:delivery-accept)[](source:ops-statement) | manifest-erd | erd-acceptance |

The manifest also keeps each view and plate with its measures, and the digest of the overview the model states.[](source:ops-manifest) Under `reader` it names the reader file with its size and its number of statements.[](source:manifest-record)

The data's format stands once, in the JSON Schema `src/pinned/data.schema.json`: every object, its keys and their order. The data is written in the shape it states.[](source:data-format)

Its `style` records the palette's id, names and resolved colours. Where the plates draw strips it adds the age bands' spans, the pin's date and the length its largest part is drawn at.[](source:ops-manifest)[](source:style-choice)

## Who accepts a delivery, and how is it published? {#p-accept}

A build shows only that the delivery came from its inputs. A named reviewer accepts it, and tests and checks never stand in for that acceptance.[](source:contract-acceptance) Acceptance records who accepted which bytes and when; it does not certify that the architecture is correct.[](source:ops-acceptance-scope)

@diagram lifecycle id=delivery-life source=delivery.lifecycle.json

@steps id=delivery-steps
| step-life-delivered | Build in place | The build writes into a new directory beside `--out`. It is renamed into place only when every artifact and the manifest are written, so a refused build leaves nothing behind.[](source:ops-build)[](source:build-rename) | delivery-life | life-delivered |
| step-life-accepted | Accepted build | `archpub accept` verifies every artifact against the manifest, sets the colophon page and writes the acceptance record, once.[](source:delivery-accept)[](source:ops-accept) | delivery-life | life-accepted |
| step-life-changed | delivery_changed | An artifact that differs from the manifest is refused: at acceptance, by `archpub verify` and again at publication.[](source:delivery-verify) | delivery-life | life-changed |
| step-life-published | Published copy | `archpub publish` copies only an accepted delivery, with its colophon page, record and signature, under its model id and version. It verifies the copy first.[](source:delivery-publish)[](source:ops-publish) | delivery-life | life-published |
| step-life-conflict | publish_conflict | A different delivery under the same version is refused; an identical one changes nothing.[](source:ops-publish) | delivery-life | life-conflict |

@facts
| Acceptance record | `acceptance.json` is an in-toto Statement of `manifest.json` and `colophon.pdf`, each by its SHA-256. Its predicate names the reviewer, the time in UTC and the model.[](source:ops-statement)[](source:delivery-statement) |
| Colophon page | `colophon.pdf` is one page in the plates' size and language. A round mark in cinnabar carries the word for accepted, the date and the reviewer's name or a seal name. A slip beside it lists the record's facts.[](source:ops-colophon)[](source:colophon-page) |
| Signature | Optional. `archpub accept --sign` signs the record's exact bytes with ssh-keygen into `acceptance.sig`, and the record names the key's fingerprint.[](source:ops-sign)[](source:delivery-sign) |
| `archpub verify` | Checks every artifact, the record and the colophon page, and that a signature is present exactly when the record names a signer. With `--allowed-signers` it checks the signature for the reviewer.[](source:ops-verify)[](source:delivery-check) |
| `archpub compare` | Checks each of two deliveries against its own manifest, then lists the files that differ. A page image or a figure file is listed under its plate, every other file as a file of the whole delivery. The acceptance record, its signature and the colophon page are not compared, and nothing is written.[](source:delivery-compare) |
| Earlier record | `verify` and `publish` refuse a record of an earlier release with `acceptance_version_unsupported`. Remove it and accept the unchanged delivery again.[](source:ops-earlier-records) |

## How did Architecture Publisher get here? {#p-history}

Architecture Publisher's changelog opens with 0.1.0-alpha.0 on 2026-09-18.[](source:changelog-first) Its 0.4.0, on 2026-10-30, made it a general model-to-media publisher.[](source:changelog-040) The timeline starts there and shows thirty-one of its releases, up to 0.31.1 on 2026-12-27; all but 0.13.1 changed what an author or a reviewer meets.[](source:changelog-0300)[](source:changelog-0310)[](source:changelog-0311)

@diagram timeline id=history source=history.timeline.json title="How Architecture Publisher got here"

## What does moving the pin change? {#p-repin}

Before moving `repository.revision` to a later commit, run `archpub check --against <commit>`. The re-pin worklist resolves the model's claims at both commits and never refuses the check.[](source:model-repin)[](source:worklist-repin)

@diagram tree id=worklist-tree source=worklist.tree.json

@steps id=worklist-steps
| step-wl-components | Per component | Its owned files that were modified, moved with the component their new path falls to, or deleted, and the files its claims take in.[](source:model-repin) | worklist-tree | wl-components |
| step-wl-relations | Per relation | The cited files that changed, as Git's rename detection reads them.[](source:worklist-fates) | worklist-tree | wl-relations |
| step-wl-refused | Refused at the later commit | The claims that would own no file and the relation files that would be gone; a build there refuses both.[](source:model-repin) | worklist-tree | wl-refused |
| step-wl-uncovered | Newly uncovered files | Files of the scope that fall under no claim at the later commit.[](source:model-repin) | worklist-tree | wl-uncovered |
| step-wl-citations | Cited line ranges | Each range the draft and its diagrams cite: the same, shifted, moved with its file, touched by a change, or gone.[](source:worklist-citation)[](source:model-repin) | worklist-tree | wl-citations |

| Moving this work from b93a53e7 to da6c5cef | Count |
| ------------------------------------------ | ----- |
| Commits since the pin                      | 69    |
| Owned files modified, of 166               | 19    |
| Owned files moved                          | 0     |
| Owned files deleted                        | 1     |
| Owned files added                          | 2     |
| Components with modified files             | 6     |
| Relations whose cited files changed        | 2     |
| Claims or relation files refused           | 0     |
| Newly uncovered files                      | 0     |

No claim and no relation file was refused, and no file fell under no claim. The 0.32.0 release changed 19 of the 166 files in scope:

- `src/plates/sizes.mjs` was deleted.
- `src/model/statements.mjs` and `src/plates/carrier-words.mjs` were added; the claims they fall under take them.
- The structure page draws a tree of directory boxes, each labelled with the parts that own files under it.
- The opened part page groups its files by directory and draws the relations that cite them.
- The history page puts the key nodes on a serpentine river.
- The change page draws the model's cards.

@callout level=warning title="The build checks only that a cited range lies within its file"
| After a re-pin, a shifted citation would cite other text. Move it to its new range, and reread every touched one.[](source:model-shifted) |

- [ ] Run `archpub check --against <commit>` before you change `repository.revision`.[](source:model-repin)
- [ ] Give each newly uncovered file a claim, and recheck each relation whose files changed.[](source:model-repin)
- [ ] Move each shifted citation to its new range, and reread every touched one.[](source:model-shifted)
- [ ] Check and build again at the new revision, with no file left uncovered.[](source:ops-check)

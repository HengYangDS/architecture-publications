# Changelog

All notable changes to this repository are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/), and versions follow
[Semantic Versioning](https://semver.org/).
Versions below `1.0.0` remain pre-release contracts and may contain incompatible changes.

## [Unreleased]

### Changed

- The ETHOS work clears the two `citation_count_touches` warnings `archpub check` reported on the
  English model at v0.32.0: the `native-evidence-evidence-store` relation label reads `keeps a
receipt` and the `work-lane-hooks` label reads `enables hooks`, so each count has a clear place
  beside its label.
- The Data Department Work Guidelines work is re-pinned at v11.6.0 (`4fadfb5d`): the model,
  both guides, the term table and the README describe the guidelines as released there. The
  35 shifted citations in each language move to their new ranges and the nine touched ones
  are reread: the land guide's section restructure, the per-peer proposal-ref retirement,
  the GitHub unacquired run, the evidence retention, the ETHOS release steps and the
  interim holds enter the guide and the timeline gains the v11.6.0 event.
- The Film Kit work is re-pinned at v0.61.0 (`8fc274a`): the model, both guides, the term
  table and the README describe the engine as released there. The 127 shifted citations in
  each language move to their new ranges and the three touched ones are reread; the guide
  states the memory reading in the run record, the flow primitive and the flow sweep of the
  motion audit, and the timeline gains the v0.60.0 and v0.61.0 events.
- The Data Department Work Guidelines work is re-pinned at v11.5.0 (`bd2b9588`): the model,
  both guides, the term table and the README describe the guidelines as released there. The
  34 shifted citations in each language move to their new ranges and the two touched ones
  are reread: the release-cadence rule, the GitHub protected-branch push rule and the Change
  relative-link rule enter the guide and the timeline gains the v11.5.0 event; the guide gains
  the 11.5.0 section, and the VERSION fact in the model, left at 11.3.0 by the last re-pin,
  now reads 11.5.0.
- The root README names Architecture Publisher 0.32.0 as the release the works are built with
  and as the release Mise runs by name, in place of 0.31.1; all six works pass
  `archpub check --repo` under 0.32.0.
- The Data Department Work Guidelines work is re-pinned at v11.4.0 (`83dfcf85`): the model,
  both guides, the term table and the README describe the guidelines as released there, with
  the eight policy topics under `docs/governance/`, the consumer and ETHOS request records
  under `docs/reference/`, the Skill's reading reference, and the verification specification's
  two requirements for the installed proof and repository code. The 22 shifted and 18 moved
  citations in each language are moved and the 52 touched ones reread; the nine files under
  `docs/governance/` join their components, the guide gains the 11.4.0 section, and the
  timeline gains the v11.4.0 event.
- The Data Department Work Guidelines work is re-pinned at v11.3.0 (`fb6e07b7`): the model,
  both guides, the term table and the README describe the guidelines as released there, with the
  review-and-improve guide, the rewritten history map under `docs/reference/`, the
  evidence-bounded use claim and the publication requirement "Published history changes only by
  a recorded exception". The 72 shifted citations in each language are moved and the 20 touched
  ones reread; the four reference files join Decision records, the guide gains the task rules of
  `openspec/config.yaml` and the 11.3.0 section, and the timeline gains the v11.3.0 event.
- The Film Kit work is re-pinned at v0.59.0 (`80e760eb`): the model, both guides, the term table
  and the README describe the engine as released there, with the sound gate's comparison of a
  retaken thought with the edition's previous sound gate record (`[sound.previous]`) and the
  picture words `filmkit edit` reports. The 123 shifted citations in each language are moved and
  the touched one reread; `src/filmkit/narration/picture_words.py` joins Auditions and edits, and
  the timeline gains the v0.59.0 event.
- The Architecture Publisher work is re-pinned at v0.32.0 (`da6c5cef`): the model, both guides,
  the term table and the README describe the publisher as released there, with the repository
  section's four pages redrawn as figures and the model's optional `history` and `changes`
  lists with their two refusals. The 62 shifted and 9 moved citations in each language are
  moved and the 3 touched ones reread, and the timeline gains the v0.32.0 event.
- The Film Kit work is re-pinned at v0.58.0 (`c2c28d18`): the model, both guides, the term table
  and the README describe the engine as released there, with the `[text_review]` declaration and
  the text review record that lets a film refuse narration until a passing review covers its
  script. The 124 shifted citations in each language are moved and the 4 touched ones reread, and
  the timeline gains the v0.58.0 event.
- The Film Kit work is re-pinned at v0.57.0 (`503cfe84`): the model, both guides, the term table
  and the README describe the engine as released there, with the chapter hold and its
  `chapter-pause` check, a film's own language declarations and the picture values the caption
  proof and the gate record bind. The 123 shifted citations in each language are moved and the
  7 touched ones reread, and the timeline gains the v0.55.1, v0.56.0 and v0.57.0 events.
- The Film Kit work is re-pinned at v0.55.0 (`d0de51dc`): the model, both guides, the term
  table and the README describe the engine as released there, with each edition's picture
  values and the picture render that draws only the keyframe groups whose inputs changed. The
  117 shifted citations in each language are moved and the 9 touched ones reread, and the
  timeline gains the v0.54.0 and v0.55.0 events.
- Re-pin the ETHOS and OpenAI Responses Proxy works at the commits their rewritten histories
  hold: ETHOS v0.2.0 at `74caf681`, mapped from `4521849e`, and OpenAI Responses Proxy v8.0.13 at
  `58930cef`, mapped from `c075faf6`. The ETHOS custody record's `sourceCommit` moves to
  `5489a203` and both custody records' `preservationCommit` to `964c9b44`, mapped from `e60fec51`
  and `e30a26d5`. Each replacement has the same tree, so no citation changes. No specification
  requirement changes (`skip_specs`).
- The ETHOS work is re-pinned at v0.3.0-beta.3 (`0c8543b5`): the model, both guides, the term
  table and the README describe the product as released there, with the history rebuild, the
  lease revoke, the forge jobs and changed-scope gate selection. The 53 shifted citations in each
  language are moved, the 7 touched ones reread, `src/ethos/application/forge.py` joins Peer
  publication, and the timeline gains the 0.3.0-beta.1, 0.3.0-beta.2 and 0.3.0-beta.3 events.

## [0.3.1] - 2026-12-28

### Changed

- Re-pin the Data Department Work Guidelines work at the rewritten commit `983a4a69` (v11.2.0),
  mapped from `938985fa` after the source repository's history rewrite; no citation changes. No
  specification requirement changes (`skip_specs`).
- Upgrade `.config/mise/mise.lock` from lockfile format version 3 to version 5 with native
  `mise lock --upgrade`; the locked versions, checksums and provenance are unchanged. No
  specification requirement changes (`skip_specs`).
- Lock ETHOS `0.3.0-beta.3` instead of `0.3.0-beta.2` and rebind the hook runtime to it. No
  specification requirement changes (`skip_specs`).
- Lock ETHOS `0.3.0-beta.2` instead of `0.3.0-beta.1` and rebind the hook runtime to it. No
  specification requirement changes (`skip_specs`).
- The repository pins ETHOS `github:HengYangDS/ethos` at 0.3.0-beta.1 and locks its linux-arm64,
  linux-x64 and macos-arm64 archives. Node moves to 26.15.1 and `prettier` to 3.10.3 in
  `package.json` and `package-lock.json`. The design rules take the shared derived-measures rule
  of the 0.3.0-beta.1 paradigm. No publication, model pin or command changes.
- The root README names Architecture Publisher 0.31.1 as the release the works are built with, in
  place of 0.30.0.
- The Architecture Publisher work is re-pinned at v0.31.1 (`b93a53e7`): the model, the guides, the
  term table and the README describe the publisher as released there, every shifted citation moved
  and every touched one reread, and the timeline counts 0.31.0 and 0.31.1.
- The Architecture Publisher work clears the two author-fixable warnings `archpub check` reported at
  v0.31.1: the English `edition` view summary is shortened so its plate sets its notes, and the
  Chinese `overview` view writes its two command-list relation labels with slashes so the work stands
  at 16 pt.

## [0.3.0] - 2026-12-26

### Changed

- Each work follows its repository's newest release — aigw-client v0.20.0 (`ff08c95920`), the Data Department
  Work Guidelines v11.2.0 (`938985fa90`), ETHOS v0.2.0 (`4521849e01`), Film Kit v0.53.0 (`df2e7f6d2c`) and the
  OpenAI Responses Proxy v8.0.13 (`c075faf62b`) — with every citation the release shifted moved, each touched one
  reread and each claim it made false corrected in both languages. Film Kit's derived uncaptioned picture and its
  decoding comparison are gone, its pictures are judged by the digests of their drawn frames, and one placer
  places a declared scene; ETHOS reaches its first stable 0.2.0; aigw-client retires its GitLab peer.
- Kind words, part names and relation lines wider than the drawing sheet's fixed columns are shortened in both
  languages, and Film Kit's two relation schedules past sixteen entries are bundled into two groups, so the
  twelve models pass the sheet's fixed schedule of sixteen entries per band.
- The repository's ETHOS toolchain moves from 0.2.0-beta.18 to 0.2.0: `.config/mise/config.toml` declares
  `"github:HengYangDS/ethos" = "0.2.0"`, and `.config/mise/mise.lock` pins the release's three platforms with
  GitHub artifact-attestation provenance. 0.2.0 is the first stable release after 0.2.0-beta.18; it changes no
  gate verdict this repository reads and adds no screen gap.
- The repository's ETHOS toolchain moves from 0.2.0-beta.16 to 0.2.0-beta.18: `.config/mise/config.toml` declares
  `"github:HengYangDS/ethos" = "0.2.0-beta.18"`, `.config/mise/mise.lock` pins the release's three platforms with
  GitHub artifact-attestation provenance, and `.ethos/profile.toml` declares `[screen] modules = ["tools/verification/concepts-sources.mjs"]`,
  the one module that writes to the screen, so `ethos status` reports no `screen-output` or `structured-logging` gap.
- The term table's source check accepts a work's pin as a 40- or 64-hex commit, as the input check and custody record
  already do, so a work whose described repository uses SHA-256 object names is no longer refused as "pins no full
  revision".
- The input check states a work's overview once as a positive contract: `overview`, when present, is a statement object in the model, and any other value fails with that one message. The separate branch that named the retired composition and its dedicated test expectation are removed.
- Hosted GitHub verification uploads its report only when the run was not cancelled and `build/evidence/ci/verification.json` exists, and still fails when a run reaches the upload without the file; `.github/workflows/ci.yml` is regenerated from the ETHOS common model at `70ea91da5` with `ethos lane project`, while the pin stays 0.2.0-beta.16.
- The input check refuses a custody member held in Git that cannot be read from the preservation commit, naming the
  member, the commit and Git's reason, and refuses a custody member or style file that leaves the work directory,
  directly or through a symbolic link, naming the file; a member named directly and through a link are refused as
  one member listed twice. A custody record of a SHA-256 repository is exercised with a git-held member, and the
  test over a work's Chinese text fails when it reads no file.
- Hosted GitHub verification runs one leg on each platform `.config/mise/mise.lock` pins — `ubuntu-24.04` and
  `ubuntu-24.04-arm` beside `macos-latest` — cancels a superseded pull-request or
  `proposal/**` run without touching `dev`, `main` or a tag, and checks out with `persist-credentials: false`;
  the declaration records why the checkout ref is the submitted head and why the locked supply is acquired
  without a cache.
- The repository's ETHOS toolchain moves from 0.2.0-beta.14 to 0.2.0-beta.16: `.config/mise/config.toml` declares
  `"github:HengYangDS/ethos" = "0.2.0-beta.16"` and keeps `locked_verify_provenance = true`, so every `mise install`
  verifies the archive's GitHub artifact attestation again; `.config/mise/mise.lock` pins that release's three
  platform archives with their checksums and `provenance = "github-attestations"`.
- The input check holds each guide figure of a work's languages against the first language's figure of the same name:
  every value but the texts a reader reads must agree, so a figure that cites another line range or links another
  state is refused, and each figure's locale must be its model's. The data department guide's English timeline drops
  an empty `layout` that its Chinese twin lacks, and two lists of file names go: one the check never read, the other
  read only to test for one name.
- The term tables of aigw-client, Architecture Publisher, the Data Department Work Guidelines, ETHOS and Film Kit
  cite the paths their pins hold: in a Source cell a code span is a path at the pin, and any other source is
  written without code spans. `npm run check:concepts -- publications/<work> --repo <checkout>` checks every code
  span against a checkout. A re-pin is complete once the deliveries rebuilt at its pin are accepted and published;
  until then the published editions stand at the old pin.
- The repository publishes to GitHub alone; its GitLab peer, pipeline and runner declarations are
  removed.
- Each work follows its repository's newest release — aigw-client v0.18.3, Architecture Publisher v0.30.0, ETHOS
  v0.2.0-beta.16, Film Kit v0.47.1 and the OpenAI Responses Proxy v8.0.11 — with every citation moved or reread.
- The Data Department Work Guidelines work follows v11.1.0 (`0d873cf7ec`): the release states CC BY 4.0 in
  place of MIT, locks ETHOS 0.2.0-beta.16 through the GitHub pin, and changes the two release steps, so the
  models, the term table and both guides say so, the 28 shifted and five touched citations in each language
  are moved or reread, and the timeline gains its v11.1.0 event.
- The Film Kit work follows v0.48.0 (`cf4af95b52`): the release declares a film's chapters and segments once
  in `content/film.toml` and keys each edition's script to them, moves each edition's clarity floor,
  speaking-rate line and uncaptioned-picture way into its own table and the sound gate's lines into `[sound]`,
  judges placed files by their inode's last change in the clean-clone check, holds a run's work against a
  second run, and removes GitLab as a forge. The 130 shifted and one moved citation in each language are moved
  and the 18 touched ones reread, the uncaptioned-picture claims say the per-edition way, and the timeline
  gains its v0.48.0 event.

### Fixed

- The input check refuses a model without a title or claiming no file, a component that is not an object or lists
  its files as something other than a list of paths, a view without an id or declared twice, a guide figure that
  is not an object, and a question-table entry that is not an object or has no lower-case slug id. It checks
  publications in name order, resolves a relative work directory, and names the member, component or path in its
  custody and claim messages.
- The input check refuses an overview that names a view its model does not declare, and a model that declares one
  component id twice. It counts a Latin title followed directly by Chinese or Korean text as opening a question or
  summary with the work's name, reads a README or term table with a byte-order mark and CRLF line endings, accepts
  the 40- or 64-character object ids of SHA-1 and SHA-256 repositories in a custody record, and names a JSON
  member that does not parse.
- The root README names Architecture Publisher 0.30.0 as the release the works are built with, where it still said 0.29.0.
- The Chinese model of the Data Department Work Guidelines states the edition and ETHOS version its pin states,
  and the input check refuses two languages that state a component's details differently; the question table,
  its matrices, the contributing guide and the trials' index describe the files and rules that exist.

## [0.2.0] - 2026-12-15

### Added

- `docs/architecture/repository-layout.md`, the first page of the documentation root `docs/`: where each kind of file
  lives and which document owns its rules.
- `tests/publication-repository.test.mjs`, the test that a work on GitHub or GitLab states its repository's
  address once.
- `questions/question-table.json`, the 27 questions a work is checked against, each asking one thing, with
  a test of the table's form; and the matrices of three works filled against it by hand.
- `trials/`, the rules and records of the trials that Architecture Publisher's roadmap opens with: the
  reviewer's procedure and seeded checks with the record of the first run, the reader experiment's protocol and
  item bank, and the definitions of the comparison of lines on screen.
- The records of those trials, each with its data, and one page on what they decided: the reader experiment (a
  work's model and guide text beside its repository raise a reader's recall from 0.450 to 0.652; one hand-written
  page of constraints does not), the reviewer's check on defects of form (no holder passes by eye), the comparison
  of lines on screen with a first figure-reading check, and the author's timing, whose protocol is added.
- A summary on every view of every work, in English and in Chinese, set beside
  its figure in the print edition. The input check refuses a view without one.
- Each work's page shows how its system got here: a timeline of the releases
  that changed what it does for its users, up to the pin, each at its tag's time
  and citing its changelog section. The AIGW, ETHOS, Film Kit and Architecture
  Publisher pages quote the file their reader writes from the pinned revision,
  and the AIGW, ETHOS, Film Kit and OpenAI Responses Proxy pages list the values
  their sources fix.
- The input check refuses a work's question or summary that opens with the work's name, which the cover sets
  directly above them.

### Changed

- Each guide's `@meta` line asks Archify for no footer panel (`feedback_links=false`): Architecture Publisher
  0.27.0 draws pages with Archify 3.3.5, which accepts the argument; 0.19.0's Archify 3.3.0 added a GitHub
  star prompt and a feedback menu that writes to Archify's maintainer, and every earlier publisher refuses
  the argument. The works are built with 0.27.0 or later.
- Film Kit's six view summaries and its longer details, 113 of 131 in Chinese and 116 of 131 in English, say what
  they said in fewer words, so that every view's part notes hold every detail beside the figure on a landscape
  plate: each keeps its subject, its conditions and the numbers and names a reader acts on, and gives up examples,
  restatements and lists that a count carries. A detail averages 26 Chinese characters instead of 46, and 62
  English ones instead of 114.
- The Film Kit work is pinned at v0.44.1. It describes the voice's tokenizer, which supply installs and the readings
  check reads with; takes carried across a pronunciation edit that leaves their spoken text, and heard takes kept
  when a segment is narrated anew; the tenth line a take is judged by; runs written into folders named by their
  key; verification after the record check; delivery refused while a disputed reading is unheard; and
  `filmkit narrate` refused before its first effect. It no longer describes the caption refresh and the set-aside
  that the releases retired, it gives the four narration files new in its scope to the parts that own them, and its
  history takes v0.42.0, v0.43.0, v0.44.0 and v0.44.1.
- The AIGW Client work is pinned at v0.17.0. It describes the provider balance the bundled DMXAPI or AIHubMix
  probe reads, of which only DMXAPI's reads a user ID; the auxiliary slots the Hermes check proves against the
  provider and model AIGW wrote; the approval policy the Codex check sets; the client lines an answer AIGW does not
  accept keeps, the answer first; and a client check that fails on the client's own warning or error only where it
  names configuration AIGW wrote, and counts every other one as a notice. Its history takes v0.15.0, v0.16.0 and
  v0.17.0.
- The ETHOS work is pinned at v0.2.0-beta.13. It describes Windows removed: no release from this one publishes a
  Windows archive or a Windows wheel, and the console, `python -m ethos.cli` and the Git hooks refuse any other host
  before they read the repository. It describes each governed repository declaring its own Python version, and its
  history takes v0.2.0-beta.13.
- The OpenAI Responses Proxy work is pinned at v8.0.3. It records that the 8.0.2 and 8.0.3 releases changed the
  release procedure, the repository's tools and the pinned versions of its dependencies, and that neither changed
  what a client or an operator meets, so both stay off its timeline.
- The repository's README says how to run Architecture Publisher 0.27.0 where an earlier release is installed:
  `mise exec github:HengYangDS/architecture-publisher@0.27.0 -- archpub …`.
- The twelve models are in format version 4, which Architecture Publisher 0.26.0 is the first to read, converted
  with `archpub migrate`; the 78 diagram files of the guides no longer state a diagram's repository or layout, a
  component's position and size, an ERD type's row and column or an entity's width, which the publisher sets. The
  input check refuses version 3.
- The twelve models are in format version 5, which Architecture Publisher 0.29.0 reads, converted with
  `archpub migrate`; each model's palette and the icons of its kinds now stand in a `style.json` beside it, which
  the model names. The input check refuses version 4 and a model whose style file its directory does not hold,
  and the repository's README builds with 0.29.0.
- ETHOS 0.2.0-beta.14 replaces 0.2.0-beta.12, declared and locked for linux-arm64, linux-x64 and macos-arm64.
- ETHOS 0.2.0-beta.12 replaces 0.2.0-beta.11, declared and locked for linux-arm64, linux-x64 and macos-arm64 only: the Windows declarations and the lock's Windows, musl and Intel macOS entries are gone, and `openspec/config.yaml` no longer names Windows.
- The works' READMEs leave the publisher releases that check and build them to the repository's README, which names
  Architecture Publisher 0.27.0 or later.
- The GitLab macOS jobs select their runners by the fleet's label, `macos-latest`, and their role, `review` or
  `protected`, instead of the hosts' former tags.
- The overviews of AIGW Client and of Architecture Publisher, in both languages, say what they said in fewer
  words, so that each fits one page when the overview is set in three sizes: a fact the same page states
  elsewhere is said once, and two short lists of AIGW Client become one.
- The twelve models of the six works no longer state `repository.browse`: Architecture Publisher 0.17.0 derives
  the template from a GitHub or GitLab address, and each work's was the one its address implies. The input
  check refuses a template stated beside such an address. The pages, images and figures keep their bytes; each
  delivery's model, and the files that carry it or its digest, lose the line.
- Every view is reached from its work's overview: ETHOS's lane step gains the station Status and its overview a
  short block on the runtime every hook runs; AIGW Client's block "What the operator does" and Film Kit's step
  "Package" name their works' first view. Each in both languages. The input check refuses a view its overview
  names nowhere (`tests/publication-overview.test.mjs`); the tests' shared model, directory and writer stand in
  `tests/fixtures/works.mjs`, and `npm test` runs every test file.
- Each work's Chinese question no longer opens with the work's name, which its cover sets directly above it.
- Seven summaries are turned so that no line of theirs stands with too little to fill it, its spaces or
  characters stretched past the house's limits: in English plates 03 and 06 of Architecture Publisher, plate 03
  of Film Kit and plate 05 of OpenAI Responses Proxy; in Chinese the ETHOS cover, the overview of Architecture
  Publisher and plate 04 of OpenAI Responses Proxy. Each says what it said before, as its other language does.
- A work's cover says its name once, in its title. The summaries of ETHOS, AIGW Client and Film Kit open
  with what the work does, in both languages, and the guidelines' Chinese summary turns the sentence whose
  spread line ended before 「OpenSpec」. The ETHOS relation into the release part names the build identity it
  admits, and plate 06 of Architecture Publisher says its Explainer page part makes the page.
- The AIGW Client work names its team file by its file: the scope names `manifests/team.toml`, and the
  overview's block on team files gives the command as `setup --from team.toml`.
- Each work names the palette its edition is drawn in, the same in both languages: ETHOS Indigo, the Data
  Department Work Guidelines Soot, Architecture Publisher Persimmon, AIGW Client Patina, Film Kit Sappan and the
  OpenAI Responses Proxy Chestnut. The Chinese editions name their editor 衡阳.
- Two measurements are made again at their works' pins. The ETHOS page's figure of one full proof holds the gates
  of a proof that v0.2.0-beta.10 ran on 2026-11-19, where it held one of v0.2.0-beta.6; the table of a pin move
  in Architecture Publisher's own page holds the work's move from v0.14.0 to v0.15.0, where it held the move
  from v0.9.0 to v0.10.0.
- Every work states its overview in its model, in both languages, and the twelve `overview.typ` compositions
  are gone: Architecture Publisher 0.15.0 draws the overview from the statement and refuses a model that names a
  composition. The input check holds a work's languages to one shape of statement and refuses a Typst file beside
  a model. The works' READMEs and term tables, the repository's README and `CONTRIBUTING.md` say so. Film Kit's
  statement names the detail audit, which its composition lacked.
- The Chinese of the six works is corrected after readings by readers other than its writer. Each term table renders
  a term by the thing it names in its work, and each Chinese model and overview composition follows its table: a
  secret is 凭据, 令牌 or 密钥 by what it is, a fetch 抓取, a checkout as a thing 检出目录; ETHOS's Attestation is
  存证, its proof 核验 and its profile 治理配置. The reasons of excluded paths that three Chinese models gave in
  English are Chinese.
- The six Chinese guides, which a work's page in a browser is built from, follow the corrected term tables and
  Chinese models, in the article and in the labels of its figures. A reader other than the writer read each guide
  against its English, and a second reader confirmed every change. DDWG's release declaration is 发布配置, Film
  Kit's bound 限值, its recognition proxy 只作旁证的识别结果 and Architecture Publisher's lock 锁文件 in their term
  tables too, and OpenAI Responses Proxy's table no longer repeats two rows.
- The works name roles, not kinds of holder: Architecture Publisher's Chinese work says 「角色」 and 「审阅者」,
  its English work `Roles`, and the Responses proxy's Chinese work 「运维者」. A test refuses 「人员」 and
  「审阅人」 in a work's Chinese files and term table.
- The repository's checks run on ETHOS 0.2.0-beta.11, the hosted GitHub job installs Mise 2026.12.4
  instead of 2026.11.9, and the hosted jobs keep their CI artifacts for 14 days.
- The repository's tools run on Node 26.14.0, and its format check on Prettier 3.10.2.
- OpenAI Responses Proxy is pinned at v8.0.1, Architecture Publisher at v0.25.0, Film Kit at
  v0.41.0, ETHOS at v0.2.0-beta.12, AIGW at v0.14.1 and the Data Department Work Guidelines at v10.3.0.
  The Architecture Publisher work lists the `skill` command, describes strips,
  palettes, age bands and the sealed acceptance of an edition, and claims
  `src/style.mjs`. The Film Kit work claims the engine's own draft and picture
  repair, its Spotlight readback and the label matches of its picture gate.
  At v0.14.0 the Architecture Publisher work describes details set as a justified paragraph in a language written
  without spaces between words, the house faces measured with their pair kerning, and a key set by its baseline. At
  v0.2.0-beta.10 the ETHOS work describes the blank-line owner of every format, the Markdown list rule, package
  markers, and the repair preview a refusal names as its next action.
  At v5.1.12 the Responses proxy work describes how a stream that ends with a top-level `error` event is ended and
  reported, and what `--port` and `--timeout-seconds` refuse. At v0.7.1 the AIGW work describes a client check that
  starts each client without a parent agent session's variables.
  At v0.22.2 the Film Kit work describes the check of an assembled soundtrack before its picture, a caption cue's
  typeset text and the edge slivers the picture comparison measures, and claims the edge-sliver module. At v0.7.2
  the AIGW work describes what a client check says of a client's own warning or error.
  At v6.0.0 the Responses proxy work no longer describes a drain as something the proxy does: upgrade, rollback and
  reload replace a listener only by handoff, a runtime without both handoff capabilities is refused, and the history
  records the release that removed the drain. At v0.22.3 the Film Kit work describes the levelling of each segment
  within its chapter.
  At v0.8.0 the AIGW work says that AIGW no longer takes over or migrates a Keychain item that 0.3.5 or earlier
  stored, that a program rollback moves no credential and is refused on a Homebrew installation, and that an empty
  Token counts as a missing one; its commands, not its entry, reach program updates, and its history ends at the
  release.
  At v6.0.1 the Responses proxy work says that the log names how every admitted response ended, a JSON response's
  among them, and its history ends at the release.
  At v0.8.1 the AIGW work says that a command asks the credential store once about a provider's Token and once
  about its balance credentials, and again only after it stores or removes that credential; its history ends at
  0.8.1, whose `aigw use` says that an entered Token was not kept when its selection fails.
  At v6.0.3 the Responses proxy work says that a handoff request that ends without the listener's answer is waited
  out before the previous release is restored, that an installed payload is read only through the generation the
  selector names, and that `uninstall` reads the payload generations before it removes the native service; its
  history ends at the release. At v0.23.1 the Film Kit work describes the detail audit, an uncaptioned picture
  derived from the captioned one and the qualification of the renderer for it, the records `preflight` asks for
  and its readiness receipt, the duration records, a narration's processes and the delivery folder a film names;
  it claims the fifteen files new in its scope, two of them as new parts, and its history ends at the release.
  At v0.15.0 the Architecture Publisher work says that a model states its overview and the publisher draws it, that
  a delivery holds the model, the pinned edition as data and a reader file, and that `archpub compare` stands beside
  acceptance; it claims the files new in its scope, `src/facts/` and `src/pinned/` as new parts, names no holder for
  `publish`, and its history ends at the release.
  At v0.8.2 the AIGW work says how a model's label is derived when its ID adds to its family's, that a configuration
  or a team file in which two models of one provider have one label is refused, that the team file keeps each
  provider's newest qualifying model of a product line and leaves a client's selection, what Codex's catalog alias
  shows, and that Hermes's configuration is read and written through `go.yaml.in/yaml/v4`; the inputs of the Hermes
  adapter's tests leave its scope, and its history ends at the release.
  At v0.24.0 the Film Kit work describes the engine's native renderer, which draws a film's pictures on a canvas of
  `@napi-rs/canvas` with no browser, in spans joined by stream copy, and what a render receipt names of it; the one
  reader of a film's `@font-face` rules; the judgment of a take that the audition, `judge` and `converge` share,
  with a take held to its words by reading; and the host's load in a duration record. Two parts join it, the take
  judgment and the native renderer, with thirteen relations more than it had, and its history ends at the release.
  At v0.24.1, which moves the repository's supply only, the Film Kit work says the same.
  At v0.8.3 the AIGW work says that `aigw setup --from` applies the team file whatever becomes of each Token, which
  providers it asks about in a terminal, what it does with a Token that its provider does not accept and with a
  prompt that is cancelled, that its JSON document has schema version 4 with a Token's state and reason, that a
  Token is validated by one request to its provider's catalog and what that request cannot refuse, and that the team
  file names four providers and recommends for each client a model on each; its history ends at the release.
  At v0.26.0 the Film Kit work says that a review round is prepared by one command, that a film's release record is
  written from its delivered build, that one run lists what a release asks of a film, that each edition's packaged
  film is scanned for still pictures under speech and that the verification and the delivery require that scan, and
  that `converge` counts a settled edition against its runtime; the seven new files of the two releases have their
  owners, and its history ends at the release.
  At v0.16.0 the Architecture Publisher work says that each plate's figure and key are delivered alone, as PNG on a
  transparent ground and as SVG, that the edition ends with an index of the parts linked from the contents, that a
  page's image is 3840 px wide by default, and that a build asks Archify once to validate and write its page; its
  history ends at the release.
  At v0.2.0-beta.11 the ETHOS work says that a release build of ETHOS pins itself in the repository's Mise
  configuration when it adopts one, that `ethos release accept` accepts a release, that `ethos host status` reads
  the host's queue, that `ethos publish --observe-hosted` reads a head's hosted runs without granting authority, and
  that an obligation which only reports refuses no path; the five new files of the release have their owners, and
  its history ends at the release.
  At v7.0.2 the Responses proxy work says that the proxy runs on macOS and Linux only, with no Windows service,
  launcher or asset, and that a Suhe.AI route sends Responses and model-catalog requests to suheai.cn through the
  same provider-portable projection as the other routes; its history records 7.0.1, whose DMXAPI route sent the
  first attempt of a stateless request as the client wrote it, and ends at 7.0.2, which withdrew it.
  At v0.10.0 the AIGW work says that every command takes the model Codex or Hermes chose in its
  own file as that client's selection unless the command names one, that a team file's import removes the local-only
  models nothing uses unless `--keep-local` is given, that a store which cannot tell whether a Token is there leaves
  the clients waiting, what Claude Code's `modelOverrides` and Claude Desktop's `behavesAs` record, and that
  `aigw check` writes schema version 5; its history ends at the release. At v0.21.0 the Architecture Publisher work
  says that the publisher lays out a guide's diagrams and refuses a diagram file that states a position, that an
  edition with a stated overview refuses a view the overview does not reach, that a plate's head links back to the
  overview and the index gives each part a paragraph of links, that a figure over the whole body sets its summary in
  the plate's head, that the reader file holds every statement once and then the guide as prose, and that the
  bundled Archify is 3.3.0; it gives owners to the eight files new in its scope that lie outside a claimed
  directory, and its history ends at the release. At v10.1.3 the DDWG work says that the guidelines hold eight
  topics, the eighth on grades, performance tiers and promotion judged from work records, that the charter's third
  non-negotiable boundary binds every risk level and its lowest level is L0 low risk, what each word of force
  allows, that the governance rules stand on two pages, one for change and release and one for source checks and CI,
  that the data topic names nine functions, and that both Forges run CI on ARM macOS only; it claims `docs/grow.md`
  as a new part, and its history ends at v10.1.0, the last release that changed what members, Agents or maintainers
  read. At v0.35.0 the Film Kit work says that one console command, `filmkit`, runs each verb of a film's build over
  a build graph that plans, builds and verifies its nodes and keeps a run record for each, in place of the
  production command and its duration records; that `filmkit check` checks a film's sources at once, its register
  through the Vale the engine pins among them, and that narration is refused until it passes; that a film's editions
  follow the languages it declares; that `filmkit narrate` settles an edition's narration and leaves a take under
  its clarity line for the author's ear; and that the picture gate weighs the mass of a scene's lit paints; it
  claims the forty-six files new in its scope, and its history ends at the release.
  At v8.0.0 the Responses proxy work says that a client's base URL names its upstream after the listener address, so
  that a new upstream needs no release, and that the provider manifest, the provider registry and the plaintext
  delivery are gone; that data requests, like the handoff, are served only to a loopback client with a loopback
  `Host`, no `Origin` and no Fetch Metadata, so a request from a web page gets HTTP 403; that an upstream origin
  cools alone; and that the payload holds no `providers.toml`, so an installation that 7.0.2 or earlier wrote is
  refused and is removed with its own `uninstall --purge` before this release is installed; its history ends at the
  release. At v0.12.0 the AIGW work says that the client runs on macOS on ARM64 and on Linux on AMD64 and ARM64,
  with no Windows and no DPAPI; that a model may declare the context window AIGW gives Codex and Hermes; that each
  client declares its program, by path or by an editor's extensions directory, and a plan stops the client whose
  program is gone, withdrawing only the files the change drops; and that a rollback to a release before 0.12.0 first
  restores the copy kept before the version 9 edits; it gives owners to the two files new in its scope, and its
  history ends at the release. At v0.2.0-beta.12 the ETHOS work says that ETHOS deprecates Windows, though this
  release still publishes its archives; that a readiness run names what it did not examine and an executed proof
  reports what its gates left in the lane; that a quiet host lets a proof skip one sampling interval; and that each
  repository keeps its domain model and the subjects, names and axes of its layout; it gives the gate inputs'
  contract to the gate policy, and its history ends at the release.
  At v0.22.0 the Architecture Publisher work says that a view may name its composition, tiers, a matrix, a radial
  figure or a spine, and that the composer chooses one for each view; that tiers fill the blank their rows leave
  with a band or spread rows; that a radial figure's slanting lines are measured along their own lines; and that the
  data's format stands once, in a JSON Schema; it gives `src/environment.json` an owner, and its history ends at the
  release. At v10.2.0 the DDWG work says that hiring may weigh qualities declared in writing for the role before its
  interviews, which set neither the entry grade nor a tier; that the decision owner tells a member their tier and
  its records in person; that the four non-negotiable boundaries are the conditions under which colleagues can rely
  on one another; and that its tools take ETHOS 0.2.0-beta.12; its history ends at the release.
  At v0.36.0 the Film Kit work cites the README's former content where v0.36.0 moved it, to pages under `docs/`,
  which its coverage leaves to the documentation; it says that `filmkit supply` runs before a build; its term table
  names, for nine terms, a file that uses each; and its history says that v0.36.0, which changed no engine code and
  no film's output, stays off the timeline.
  At v8.0.1 the Responses proxy work says that the Responses relay refuses a web page's request; that each upstream
  is written in one form, so two spellings share its cooldown and connections, and a host spelling 8.0.0 admitted,
  such as `127.1` or a name with a trailing dot, is refused with HTTP 404; that a refused non-local request is
  counted but never becomes the last failure; and that idle upstream connections are bounded and the listener closes
  them on time; its history ends at the release.
  At v0.13.0 the AIGW work says that Codex's model picker lists the selected model and, for each other family, the
  first model on Codex's protocol, each with its declared context window, leaves out a model that the catalog cannot
  describe, and hides the rest of Codex's table; it gives the file new in its scope to the Codex adapter, and its
  history ends at the release.
  At v0.23.0 the Architecture Publisher work says that a summary stands in a plate's head only where it fits, and
  otherwise above the figure or beside a narrower one; that a view left in tiers whose figure misses the blank gate
  beside its summary may set it above; that a lone outside card of the first or last column may stand on its side
  across the figure; that a matrix's rules count as lines for the balance gates; and that a plate's title is
  measured in its display face. It claims the five files new in its scope, and its history ends at the release. At
  v0.38.0 the Film Kit work describes `filmkit preview`, the spacing floors of its picture gate, the refusal of a
  sentence whose voice begins more than 0.15 s late, the tools a build names as missing before it runs any node, and
  when the source check holds the narration; it claims the two new files that no part's directory claimed, and its
  history takes v0.37.0, v0.37.1 and v0.38.0.
  At v0.24.0 the Architecture Publisher work lists Lucide 1.83.0 among its supplies, and its history takes the
  release in which the LikeC4 importer parses with LikeC4 1.61.1. At v0.40.0 the Film Kit work describes the source
  checked at its pin, the heteronyms' parts of speech, the reference recordings bound to the cast, the font subsets
  cut from whole fonts, a retained take carried to new fingerprints, and the check that a release was built in a
  clean clone of its tag; it claims the nine files new in its scope, no longer claims the watched-characters file
  the release removed, and its history takes v0.39.0 and v0.40.0.
  At v0.14.0 the AIGW work describes the auxiliary models of Claude Code and Hermes: the auxiliary family a family
  names, what each client receives, and what `aigw status` and `aigw check` say of a client's. At v10.3.0 the Data
  Department Work Guidelines work says that a next grade's responsibility is delegated only on shown willingness and
  ability, and counts six topics that cite the charter's risk levels. At v0.41.0 the Film Kit work describes
  captions held to a reading rate, the caption terms and written sources the check asks about, supplies by part, the
  picture gate's lit floor and the sync audit by line.
  At v0.25.0 the Architecture Publisher work describes cards sized by their content and none stretched, a plate's
  further rows, converging relations on one trunk, the part notes a plate in tiers sets where they fit and the
  drawing sheet's title block, and no longer describes the band, the side card and the spread rows its release
  withdrew; its history takes v0.25.0. At v0.14.1 the AIGW work describes the Hermes client check on a private copy
  of the dependency environment its installation selects, with an install-state folder of its own, and the check's
  refusals; it claims the six files new in its scope, and its history takes v0.14.1.
- The ETHOS work claims the application layer and the operation catalog. The
  AIGW work uses the client's new vocabulary: it no longer has a renaming
  component, and its catalog, readiness, configuration and rollout panels follow
  v0.7.0.
- The Film Kit work names its subject Film Kit, as its project does, and keeps
  `filmkit` for the package, its commands and paths. Its motion audit lists dash
  snaps, and its 1080p films are averaged over each 2×2 block and keyed every 2 s.
- Each work's term table opens as `<title>: term renderings`, is introduced in
  English and names the revision it cites; the film repositories are cited by
  their public names at their releases. The input check refuses a README or term
  table that does not name its work's title and pinned revision.
- Each work holds each of its languages in a directory of its own, `en/` and
  `zh/`, with the same files, and its term table `concepts.md` beside them; each
  English model names its locale. The input check refuses any other layout, and
  each language is built from its own directory:
  `archpub build publications/<work>/<language>/model.json`.

### Fixed

- The page of constraints that the reader experiment gave its readers for ETHOS states the per-file ceiling as 500
  lines, from the decision record that corrects it, where it said 512 from a stale one. The experiment's record
  quotes the line as the readers had it; no item asked for the ceiling and no score changes.

## [0.1.0] - 2026-11-09

### Added

- Six works, each an Architecture Model that Architecture Publisher draws as a print edition and an
  interactive page: ETHOS, AIGW Client Projection, Architecture Publisher, Data Department Work
  Guidelines, filmkit and OpenAI Responses Proxy.
- Each work's model in format version 3, in English and in a zh-CN translation with its own
  overview, guide and table of term renderings.
- Checks of the works' inputs and formatting, and publication of the repository to GitHub and
  GitLab.
- `VERSION` as the repository's only version source.

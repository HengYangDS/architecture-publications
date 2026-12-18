import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFile, readdir, realpath } from "node:fs/promises";
import path from "node:path";

const MODEL_FORMAT = "architecture-publisher.model";
/** What a work holds beside its language directories: its description, custody record and term table. */
const WORK_FILES = new Set(["README.md", "source.json", "concepts.md"]);
/** In an overview's statement, the keys that identify a point or refer to one, to a view or to a part. */
const REFERENCES = new Set(["id", "from", "to", "at", "after", "view", "part"]);
/** A guide the publisher delivers as the page: an Archify draft in a directory of its own. */
const GUIDE = /^(?!\.\.?\/)[^/\\]+\/[^/\\]+\.archify\.md$/;
const REVISION = /^([0-9a-f]{40}|[0-9a-f]{64})$/;
/** A repository's address on a Forge whose file addresses Architecture Publisher derives from it (0.17.0). */
const FORGE = /^https:\/\/(github\.com|gitlab\.com)\//iu;
/** The locales the publisher reads. */
const LOCALES = new Set(["en", "zh-CN", "zh-TW", "es", "ko"]);
/** A locale's language, which names the directory that holds a work's model in that locale. */
const languageOf = (locale) => locale.split("-")[0];
const LANGUAGES = new Set([...LOCALES].map(languageOf));

const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");
const readJson = async (file) => JSON.parse(await readFile(file, "utf8"));
const below = (directory, file) => {
  const relation = path.relative(directory, file);
  return (
    relation !== "" &&
    relation !== ".." &&
    !relation.startsWith(`..${path.sep}`) &&
    !path.isAbsolute(relation)
  );
};
// A file a work names: lexically below the real directory, returned as the real path it resolves to when it
// exists, so the caller reads what the check saw.
const localFile = async (directory, relative) => {
  assert.ok(typeof relative === "string" && relative.length > 0, "a member names no target path");
  const root = await realpath(directory);
  const file = path.resolve(root, relative);
  assert.ok(below(root, file), `${relative} is outside ${root}`);
  try {
    const resolved = await realpath(file);
    assert.ok(below(root, resolved), `${relative} is outside ${root}`);
    return resolved;
  } catch (error) {
    if (error.code === "ENOENT") return file;
    throw error;
  }
};

export async function verifyCustody(directory, repositoryRoot) {
  const source = await readJson(path.join(directory, "source.json"));
  assert.ok(
    source && typeof source === "object" && !Array.isArray(source),
    "the custody record is not an object",
  );
  assert.match(source.sourceCommit, REVISION, "sourceCommit is not a full commit");
  assert.match(source.sourceTree, REVISION, "sourceTree is not a full tree");
  assert.match(source.preservationCommit, REVISION, "preservationCommit is not a full commit");
  assert.ok(
    Array.isArray(source.members) && source.members.length > 0,
    "the custody record lists no members",
  );
  const targets = new Set();
  const repository = await realpath(repositoryRoot);
  for (const member of source.members) {
    assert.ok(
      member && typeof member === "object" && !Array.isArray(member),
      "a member is not an object",
    );
    assert.ok(
      typeof member.source === "string" && member.source.length > 0,
      "a member names no source",
    );
    const file = await localFile(directory, member.target);
    assert.ok(!targets.has(file), `${member.target} is listed twice`);
    targets.add(file);
    assert.ok(
      member.storage === undefined || member.storage === "git",
      `the storage ${member.storage} is not supported`,
    );
    let bytes;
    if (member.storage === "git") {
      try {
        bytes = execFileSync(
          "git",
          [
            "show",
            `${source.preservationCommit}:${path.relative(repository, file).split(path.sep).join("/")}`,
          ],
          {
            cwd: repository,
            timeout: 10000,
            maxBuffer: 8 * 1024 * 1024,
            stdio: ["ignore", "pipe", "pipe"],
          },
        );
      } catch (error) {
        const reason = (error.stderr?.toString("utf8").trim() || error.message).split("\n")[0];
        assert.fail(
          `${member.target} cannot be read from the preservation commit ${source.preservationCommit}: ${reason}`,
        );
      }
    } else {
      bytes = await readFile(file);
    }
    assert.equal(
      bytes.length,
      member.bytes,
      `${member.target} holds ${bytes.length} bytes, not ${member.bytes}`,
    );
    assert.equal(sha256(bytes), member.sha256, `${member.target} has another digest`);
    if (member.target.endsWith(".json")) {
      try {
        JSON.parse(bytes.toString("utf8"));
      } catch (error) {
        assert.fail(`${member.target} is not valid JSON: ${error.message}`);
      }
    }
  }
}

/** Whether a text begins with the first word of a title: the word itself, a word apart from what follows. */
export function opensWithName(text, title) {
  const lead = typeof title === "string" ? title.trim().split(/\s+/u)[0] : "";
  const body = typeof text === "string" ? text.trim() : "";
  if (!lead || !body.startsWith(lead)) return false;
  const after = body.slice(lead.length);
  return (
    after === "" ||
    /^[\s\p{P}]/u.test(after) ||
    /\p{Script=Han}$/u.test(lead) ||
    /^[\p{Script=Han}\p{Script=Hangul}]/u.test(after)
  );
}

/** The views an overview statement names: every `view` of its steps, stations, blocks and further courses. */
function viewsNamed(value, named = new Set()) {
  if (Array.isArray(value)) for (const item of value) viewsNamed(item, named);
  else if (value && typeof value === "object")
    for (const [key, item] of Object.entries(value))
      if (key === "view") named.add(item);
      else viewsNamed(item, named);
  return named;
}

export async function verifyModel(directory) {
  const model = await readJson(path.join(directory, "model.json"));
  assert.equal(model.format, MODEL_FORMAT);
  assert.equal(model.version, 5);
  // Version 5 keeps the palette and the kinds' icons in a style file beside the model, which the model names.
  const style = typeof model.style === "string" ? model.style.trim() : "";
  assert.ok(style, "the model names no style file");
  assert.ok(!/[/\\]/u.test(style), `the style ${style} is not a file beside the model`);
  const styleFile = await localFile(directory, style);
  await readJson(styleFile).catch((error) => {
    assert.fail(
      `the model names a style file it does not hold: ${style} (${error.code ?? error.message})`,
    );
  });
  assert.ok(typeof model.id === "string" && model.id.length > 0);
  assert.match(model.repository?.revision ?? "", REVISION);
  const title = typeof model.title === "string" ? model.title.trim() : "";
  assert.ok(title, "the model has no title");
  // The publisher reads each claimed file at the revision and records its digest in the delivery.
  assert.ok(Array.isArray(model.components), "the model's components are not a list");
  const componentIds = new Set();
  for (const [index, component] of model.components.entries()) {
    assert.ok(
      component && typeof component === "object" && !Array.isArray(component),
      "a component is not an object",
    );
    const name =
      typeof component.id === "string" && component.id ? component.id : `at index ${index}`;
    if (typeof component.id === "string" && component.id) {
      assert.ok(!componentIds.has(component.id), `the component ${component.id} is declared twice`);
      componentIds.add(component.id);
    }
    assert.ok(
      component.files === undefined || Array.isArray(component.files),
      `the component ${name} lists its files as something other than a list`,
    );
  }
  const claims = model.components.flatMap((component) => component.files ?? []);
  assert.ok(claims.length > 0, "the model claims no files");
  assert.ok(
    claims.every((file) => typeof file === "string" && file.trim()),
    "a claimed file is not a path",
  );
  // The publisher names a view's plate, panel and viewer by its own title, and sets its summary beside its figure.
  // The overview is the edition's map: every view is reached from it.
  assert.ok(
    model.views === undefined || Array.isArray(model.views),
    "the model's views are not a list",
  );
  const named = viewsNamed(model.overview);
  const seen = new Set();
  for (const view of model.views ?? []) {
    assert.ok(view && typeof view === "object" && !Array.isArray(view), "a view is not an object");
    assert.ok(typeof view.id === "string" && view.id.trim(), "a view has no id");
    assert.ok(!seen.has(view.id), `the view ${view.id} is declared twice`);
    seen.add(view.id);
    const viewTitle = typeof view.title === "string" ? view.title.trim() : "";
    assert.ok(viewTitle && viewTitle !== title, `view ${view.id} has no title of its own`);
    const summary = typeof view.summary === "string" ? view.summary.trim() : "";
    assert.ok(summary, `view ${view.id} has no summary`);
    assert.ok(named.has(view.id), `the overview names no element for view ${view.id}`);
  }
  const undeclared = [...named].find((id) => typeof id !== "string" || !seen.has(id));
  const namedView = typeof undeclared === "string" ? undeclared : JSON.stringify(undeclared);
  assert.ok(
    undeclared === undefined,
    `the overview names the view ${namedView}, which the model does not declare`,
  );
  // The cover sets the title above the question and the summary: either one opening with the work's name says
  // it twice.
  assert.ok(!opensWithName(model.question, model.title), "the question opens with the work's name");
  assert.ok(!opensWithName(model.summary, model.title), "the summary opens with the work's name");
  // The publisher derives the browse template from a GitHub or GitLab address, so a work there states it once.
  assert.ok(
    model.repository?.browse === undefined || !FORGE.test(model.repository?.url ?? ""),
    "the model states the browse template its GitHub or GitLab address implies",
  );
  return model.id;
}

/** Whether a guide's directory, which may hold regular files only, holds its draft. */
async function holdsDraft(directory, draft) {
  let held = false;
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    assert.ok(entry.isFile(), `${entry.name} in the guide's directory is not a regular file`);
    held ||= entry.name === draft;
  }
  return held;
}

/**
 * The files a language directory holds: its model and the directory of the guide it names, which may hold regular
 * files only. The overview is stated in the model and is no file: the publisher draws it.
 */
async function modelFiles(directory, model, language) {
  const { overview, guide } = model;
  // A model may state its overview. A file's name there is a composition, which the publisher no longer reads.
  assert.ok(
    typeof overview !== "string",
    `the overview ${overview} names a composition, which the publisher retired: state the overview in the model`,
  );
  assert.ok(
    overview === undefined ||
      (overview !== null && typeof overview === "object" && !Array.isArray(overview)),
    "the overview is not a statement in the model",
  );
  // A model may name its guide, which its directory then holds in a directory of its own.
  assert.ok(
    guide === undefined || (typeof guide === "string" && GUIDE.test(guide)),
    `the guide ${guide} is not an Archify draft in a directory of its own`,
  );
  const [guideDirectory, draft] = guide ? guide.split("/") : [];
  const allowed = new Set(["model.json"]);
  // A version 5 model's style, which its own directory holds beside it.
  if (typeof model.style === "string" && model.style.trim()) allowed.add(model.style.trim());
  let guideHeld = false;
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.isDirectory() && entry.name === guideDirectory) {
      guideHeld = await holdsDraft(path.join(directory, entry.name), draft);
      continue;
    }
    assert.ok(
      entry.isFile() && allowed.has(entry.name),
      `${language}/${entry.name} is not a work file`,
    );
  }
  assert.ok(!guide || guideHeld, `${language}: the guide ${guide} is missing`);
}

/**
 * In a guide figure, the keys whose texts each language words in its own way: the texts a reader reads, a span's
 * `name` among them though an attribute's `name` is a name in the code, and the locale, held against the model's.
 */
const FIGURE_TEXTS = new Set([
  "title",
  "subtitle",
  "label",
  "sublabel",
  "detail",
  "items",
  "service",
  "tag",
  "locale",
]);
/** In an overview's statement every text is the reader's but those under a reference key. */
const overviewText = (key) => !REFERENCES.has(key);
const figureText = (key, parent) => FIGURE_TEXTS.has(key) || (key === "name" && parent === "spans");

/**
 * The shape of a statement or a guide figure: every text the reader reads emptied and every other value kept, so
 * that two languages of one work can be held against each other.
 * @param {unknown} value
 * @param {(key: string, parent: string) => boolean} translated whether a text under this key, in an object under
 *   that one, is the reader's
 * @param {string} [key] the key the value stands under
 * @param {string} [parent] the key its object stands under
 */
function shapeOf(value, translated, key = "", parent = "") {
  if (Array.isArray(value)) return value.map((member) => shapeOf(member, translated, key, parent));
  if (value && typeof value === "object")
    return Object.fromEntries(
      Object.entries(value).map(([name, member]) => [name, shapeOf(member, translated, name, key)]),
    );
  return typeof value === "string" && translated(key, parent) ? "" : value;
}

const VERSION = /\d+(?:\.\d+){2,}(?:-[0-9A-Za-z]+(?:\.[0-9A-Za-z]+)*)?/g;

/**
 * What a component's details state that does not translate: how many there are, and their version numbers.
 * @param {{ details?: Record<string, string> } | undefined} component
 */
function detailsShape(component) {
  const values = Object.values(component?.details ?? {});
  return `${values.length} [${values.join("\n").match(VERSION)?.sort().join(", ") ?? ""}]`;
}

/**
 * Where two shapes first differ, as a path into the statement, or null when they are one shape.
 * @param {unknown} one @param {unknown} other @param {string} at
 * @returns {string | null}
 */
function firstDifference(one, other, at = "/overview") {
  if (Array.isArray(one) !== Array.isArray(other)) return at;
  if (Array.isArray(one) && Array.isArray(other)) {
    if (one.length !== other.length) return at;
    for (const [index, member] of one.entries()) {
      const found = firstDifference(member, other[index], `${at}/${index}`);
      if (found) return found;
    }
    return null;
  }
  if (one && other && typeof one === "object" && typeof other === "object") {
    for (const name of new Set([...Object.keys(one), ...Object.keys(other)])) {
      if (!(name in one) || !(name in other)) return `${at}/${name}`;
      const found = firstDifference(one[name], other[name], `${at}/${name}`);
      if (found) return found;
    }
    return null;
  }
  return one === other ? null : at;
}

/** Every file below a directory, as sorted paths relative to it. */
async function filesBelow(directory) {
  const entries = await readdir(directory, { recursive: true, withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile())
    .map((entry) =>
      path.relative(directory, path.join(entry.parentPath, entry.name)).split(path.sep).join("/"),
    )
    .sort();
}

/** One language of a work: a model that names a locale of that language, and the files its directory holds. */
async function verifyLanguage(directory, language) {
  const model = await readJson(path.join(directory, "model.json"));
  assert.ok(
    LOCALES.has(model.locale),
    `${language}/model.json names no locale the publisher reads`,
  );
  const article = /^[aeiou]/u.test(model.locale) ? "an" : "a";
  assert.equal(
    languageOf(model.locale),
    language,
    `${language} holds ${article} ${model.locale} model`,
  );
  await modelFiles(directory, model, language);
  await verifyModel(directory);
  return { model, files: await filesBelow(directory) };
}

/**
 * A work's README and term table name its subject and pin: the README opens with the model's title and names the full
 * revision, and the term table opens with that title and "term renderings" and names the revision's first seven
 * characters, so a new pin that leaves either behind is refused.
 */
async function verifyNaming(directory, model, concepts) {
  const title = model.title.trim();
  const revision = model.repository.revision;
  const opening = async (name) =>
    (await readFile(path.join(directory, name), "utf8")).replace(/^\uFEFF/u, "").split(/\r?\n/u);
  const [readmeHeading, ...readme] = await opening("README.md");
  assert.equal(readmeHeading, `# ${title}`, `README.md is not headed "# ${title}"`);
  assert.ok(
    readme.join("\n").includes(revision),
    `README.md does not name the pinned revision ${revision}`,
  );
  if (!concepts) return;
  const [tableHeading, ...table] = await opening("concepts.md");
  const heading = `# ${title}: term renderings`;
  assert.equal(tableHeading, heading, `concepts.md is not headed "${heading}"`);
  assert.ok(
    table.join("\n").includes(revision.slice(0, 7)),
    `concepts.md does not name the pinned revision ${revision.slice(0, 7)}`,
  );
}

/**
 * A work: each of its languages in a directory named by that language, every one with the same files and a model of
 * one id and revision that states one overview, beside its README, an optional custody record and, in more than one
 * language, its term table.
 */
export async function verifyWork(directory, repositoryRoot) {
  const names = [];
  const languages = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.isDirectory() && LANGUAGES.has(entry.name)) {
      languages.push(entry.name);
      continue;
    }
    assert.ok(entry.isFile() && WORK_FILES.has(entry.name), `${entry.name} is not a work file`);
    names.push(entry.name);
  }
  assert.ok(names.includes("README.md"), "the work holds no README.md");
  assert.ok(languages.length > 0, "the work holds no language");
  const concepts = names.includes("concepts.md");
  assert.ok(languages.length > 1 || !concepts, "a work in one language holds concepts.md");
  assert.ok(
    languages.length < 2 || concepts,
    "a work in more than one language holds no concepts.md",
  );
  if (names.includes("source.json")) await verifyCustody(directory, repositoryRoot);
  const [first, ...others] = languages.sort();
  const reference = await verifyLanguage(path.join(directory, first), first);
  // Each guide figure of every language, the first included, is a JSON object in its model's locale.
  const guideDirectory = reference.model.guide?.split("/")[0];
  const figures = reference.files.filter(
    (file) => guideDirectory && file.startsWith(`${guideDirectory}/`) && file.endsWith(".json"),
  );
  const readFigure = async (language, file) => {
    const figure = await readJson(path.join(directory, language, file)).catch((error) =>
      assert.fail(`${language}/${file} is not JSON: ${error.message}`),
    );
    assert.ok(
      figure !== null && typeof figure === "object" && !Array.isArray(figure),
      `${language}/${file} is not a guide figure`,
    );
    return figure;
  };
  const figuresOf = new Map();
  for (const file of figures) {
    const figure = await readFigure(first, file);
    assert.equal(
      figure.meta?.locale ?? "en",
      reference.model.locale,
      `${first}/${file} is in ${figure.meta?.locale ?? "en"}, not its model's ${reference.model.locale}`,
    );
    figuresOf.set(file, figure);
  }
  for (const language of others) {
    const { model, files } = await verifyLanguage(path.join(directory, language), language);
    assert.equal(
      model.id,
      reference.model.id,
      `${language} holds ${model.id}, not ${first}'s ${reference.model.id}`,
    );
    const [pinned, pin] = [model.repository?.revision, reference.model.repository?.revision];
    assert.equal(pinned, pin, `${language} pins ${pinned}, not ${first}'s ${pin}`);
    const missing = reference.files.find((file) => !files.includes(file));
    assert.ok(!missing, `${language} lacks ${missing}, which ${first} holds`);
    const extra = files.find((file) => !reference.files.includes(file));
    assert.ok(!extra, `${language} holds ${extra}, which ${first} lacks`);
    // The languages of a work state one overview: the same blocks, points and references, in other words.
    const differs = firstDifference(
      shapeOf(reference.model.overview ?? null, overviewText),
      shapeOf(model.overview ?? null, overviewText),
    );
    assert.ok(!differs, `${language} states another overview than ${first} at ${differs}`);
    // Each guide figure likewise: the same structure and values, its readers' texts in other words.
    for (const file of figures) {
      const figure = await readFigure(language, file);
      assert.equal(
        figure.meta?.locale ?? "en",
        model.locale,
        `${language}/${file} is in ${figure.meta?.locale ?? "en"}, not its model's ${model.locale}`,
      );
      const place = firstDifference(
        shapeOf(figuresOf.get(file), figureText),
        shapeOf(figure, figureText),
        "",
      );
      assert.ok(
        place === null,
        `${language} states ${file} otherwise than ${first} at ${place || "/"}`,
      );
    }
    // Each component's details likewise: the same count and the same version numbers, in other words.
    const stated = new Map(model.components?.map((component) => [component.id, component]));
    const referenceComponents = new Map(
      reference.model.components?.map((component) => [component.id, component]),
    );
    for (const id of new Set([...referenceComponents.keys(), ...stated.keys()])) {
      assert.ok(stated.has(id), `${language} lacks the component ${id}, which ${first} states`);
      assert.ok(
        referenceComponents.has(id),
        `${language} states the component ${id}, which ${first} lacks`,
      );
      const [want, got] = [detailsShape(referenceComponents.get(id)), detailsShape(stated.get(id))];
      assert.equal(
        got,
        want,
        `${language} states the details of ${id} as ${got}, not ${first}'s ${want}`,
      );
    }
  }
  // The README and the term table are written in English, which sorts first among the languages, so they name the
  // first language's title: the English one whenever the work has it.
  await verifyNaming(directory, reference.model, concepts);
  return reference.model.id;
}

export async function verifyPublications(publications, repositoryRoot) {
  const works = new Map();
  const entries = (await readdir(publications, { withFileTypes: true })).sort((one, other) =>
    one.name < other.name ? -1 : one.name > other.name ? 1 : 0,
  );
  for (const entry of entries) {
    assert.ok(entry.isDirectory(), `${entry.name} is not a work directory`);
    const id = await verifyWork(path.join(publications, entry.name), repositoryRoot);
    assert.ok(!works.has(id), `${entry.name} and ${works.get(id)} both publish ${id}`);
    works.set(id, entry.name);
  }
  return works;
}

const LENSES = new Set(["product", "architecture", "project"]);
const ASKING_ROLES = new Set(["newcomer", "evaluator"]);

/**
 * Verify the question table's form and return its entries: each has an id unique in the table, a lens, at
 * least one role that asks it and a question, and may name the one genre of repository it applies to.
 */
export async function verifyQuestionTable(file) {
  const table = await readJson(file);
  assert.equal(
    table.format,
    "architecture-publications.question-table",
    "the question table names another format",
  );
  assert.ok(
    Array.isArray(table.entries) && table.entries.length > 0,
    "the question table holds no entries",
  );
  const seen = new Set();
  for (const entry of table.entries) {
    assert.ok(
      entry && typeof entry === "object" && !Array.isArray(entry),
      "an entry of the question table is not an object",
    );
    assert.ok(
      typeof entry.id === "string" && /^[a-z][a-z0-9-]*$/u.test(entry.id),
      `the entry id ${entry.id} is not a lower-case slug`,
    );
    assert.ok(!seen.has(entry.id), `the entry ${entry.id} is named twice`);
    seen.add(entry.id);
    assert.ok(LENSES.has(entry.lens), `the entry ${entry.id} names no known lens`);
    assert.ok(
      Array.isArray(entry.asks) && entry.asks.length > 0,
      `no role asks the entry ${entry.id}`,
    );
    for (const role of entry.asks)
      assert.ok(ASKING_ROLES.has(role), `the entry ${entry.id} names the unknown role ${role}`);
    assert.ok(
      typeof entry.question === "string" && entry.question.trim(),
      `the entry ${entry.id} has no question`,
    );
    if ("genre" in entry)
      assert.ok(
        typeof entry.genre === "string" && entry.genre.trim(),
        `the entry ${entry.id} names an empty genre`,
      );
  }
  return table.entries;
}

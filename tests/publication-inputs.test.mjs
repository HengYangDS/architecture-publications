import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtemp, mkdir, readdir, readFile, rm, symlink, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import {
  opensWithName,
  verifyCustody,
  verifyModel,
  verifyPublications,
  verifyQuestionTable,
  verifyWork,
} from "../tools/verification/publication-inputs.mjs";
import {
  chinese,
  guideDraft,
  guided,
  model,
  readme,
  stated,
  termTable,
  viewed,
  withDirectory,
  writeModel,
  writeWork,
} from "./fixtures/works.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

test("every work is one pinned model with verified custody and a unique id", async () => {
  const works = await verifyPublications(path.join(root, "publications"), root);
  assert.deepEqual([...works.keys()].sort(), [
    "aigw-client",
    "architecture-publisher",
    "ddwg",
    "ethos",
    "filmkit",
    "openai-responses-proxy",
  ]);
});

test("a model is refused unless it is the publisher's format pinned exactly", async () => {
  await withDirectory(async (directory) => {
    await writeModel(directory, model("shop"));
    assert.equal(await verifyModel(directory), "shop");
    for (const [mutate, refusal] of [
      [(copy) => (copy.format = "architecture.claim-model/v2"), assert.AssertionError],
      [(copy) => (copy.version = 2), assert.AssertionError],
      [(copy) => (copy.version = 3), assert.AssertionError],
      [(copy) => (copy.version = 4), assert.AssertionError],
      [(copy) => delete copy.style, assert.AssertionError],
      [(copy) => (copy.style = " "), assert.AssertionError],
      [(copy) => (copy.repository.revision = "a".repeat(7)), assert.AssertionError],
      [(copy) => delete copy.repository, assert.AssertionError],
      [(copy) => (copy.components[0].files = []), /the model claims no files/],
      [(copy) => delete copy.components[0].files, /the model claims no files/],
      [
        (copy) => (copy.components[0].files = "orders.go"),
        /the component orders lists its files as something other than a list/,
      ],
      [
        (copy) => {
          delete copy.components[0].id;
          copy.components[0].files = "orders.go";
        },
        /the component at index 0 lists its files as something other than a list/,
      ],
      [(copy) => delete copy.title, /the model has no title/],
      [(copy) => (copy.title = " "), /the model has no title/],
      [(copy) => (copy.components = {}), /the model's components are not a list/],
      [(copy) => (copy.components[0] = null), /a component is not an object/],
      [(copy) => (copy.components[0].files = [""]), /a claimed file is not a path/],
      [(copy) => (copy.components[0].files = [7]), /a claimed file is not a path/],
      [
        (copy) => copy.components.push({ ...copy.components[0] }),
        /the component orders is declared twice/,
      ],
      [(copy) => (copy.views = {}), /the model's views are not a list/],
      [(copy) => (copy.views = [null]), /a view is not an object/],
      [
        (copy) => (copy.views = [{ id: 7, title: "Overview", summary: "Orders." }]),
        /a view has no id/,
      ],
      [
        (copy) => {
          copy.overview = { blocks: [{ view: "a" }] };
          copy.views = [
            { id: "a", title: "Overview", summary: "Orders." },
            { id: "a", title: "Flow", summary: "Orders." },
          ];
        },
        /the view a is declared twice/,
      ],
    ]) {
      const copy = structuredClone(model("shop"));
      mutate(copy);
      await writeModel(directory, copy);
      await assert.rejects(verifyModel(directory), refusal);
    }
    // A model that names a style file it does not hold is outside the format, even at version 5.
    await writeModel(directory, { ...model("shop"), style: "missing.json" }, null);
    await assert.rejects(verifyModel(directory), /names a style file it does not hold/);
  });
});

test("every view is named by a title of its own", async () => {
  await withDirectory(async (directory) => {
    const titled = viewed();
    await writeModel(directory, titled);
    assert.equal(await verifyModel(directory), "shop");
    for (const title of [undefined, " ", "Shop"]) {
      const copy = structuredClone(titled);
      copy.views[0].title = title;
      await writeModel(directory, copy);
      await assert.rejects(verifyModel(directory), /view overview has no title of its own/);
    }
    // The model's title and the view's are compared once both are trimmed.
    await writeModel(directory, { ...titled, title: " Shop " });
    assert.equal(await verifyModel(directory), "shop");
    const spaced = structuredClone(titled);
    spaced.title = " Shop ";
    spaced.views[0].title = "Shop ";
    await writeModel(directory, spaced);
    await assert.rejects(verifyModel(directory), /view overview has no title of its own/);
  });
});

test("a work's question and summary do not open with its name, which the cover sets above them", async () => {
  assert.equal(opensWithName("ETHOS compiles a plan.", "ETHOS"), true);
  assert.equal(opensWithName("Film Kit narrates each edition.", "Film Kit"), true);
  assert.equal(opensWithName("AIGW 把配置放在一个文件里。", "AIGW 统一客户端配置"), true);
  assert.equal(opensWithName("数据部门工作指南把读者引到规则。", "数据部门工作指南"), true);
  assert.equal(opensWithName("Shop是一个商店。", "Shop"), true);
  assert.equal(opensWithName("Shop은 주문을 받는다.", "Shop"), true);
  assert.equal(opensWithName("Each effect is admitted on a pass.", "ETHOS"), false);
  assert.equal(opensWithName("Filmmakers read it.", "Film Kit"), false);
  await withDirectory(async (directory) => {
    const work = { ...model("shop"), summary: "Shop takes orders." };
    await writeModel(directory, work);
    await assert.rejects(verifyModel(directory), /the summary opens with the work's name/);
    Object.assign(work, { summary: "Shop是一个商店。", question: "怎样送货？" });
    await writeModel(directory, work);
    await assert.rejects(verifyModel(directory), /the summary opens with the work's name/);
    Object.assign(work, { summary: "Orders reach the warehouse.", question: "Shop 怎样送货？" });
    await writeModel(directory, work);
    await assert.rejects(verifyModel(directory), /the question opens with the work's name/);
  });
});

test("every view carries a summary", async () => {
  await withDirectory(async (directory) => {
    const summarised = viewed();
    await writeModel(directory, summarised);
    assert.equal(await verifyModel(directory), "shop");
    for (const summary of [undefined, " ", 7]) {
      const copy = structuredClone(summarised);
      copy.views[0].summary = summary;
      await writeModel(directory, copy);
      await assert.rejects(verifyModel(directory), /view overview has no summary/);
    }
  });
});

test("a work holds only its languages, description, custody record and term table", async () => {
  await withDirectory(async (directory) => {
    await writeWork(directory);
    assert.equal(await verifyWork(directory, directory), "shop");
    for (const name of ["build-request.json", "model.json"]) {
      await writeFile(path.join(directory, name), "{}");
      await assert.rejects(
        verifyWork(directory, directory),
        new RegExp(`: ${name.replace(".", "\\.")} is not a work file`),
      );
      await rm(path.join(directory, name));
    }
    await writeFile(path.join(directory, "concepts.md"), termTable());
    await assert.rejects(
      verifyWork(directory, directory),
      /a work in one language holds concepts\.md/,
    );
    await rm(path.join(directory, "concepts.md"));
    await rm(path.join(directory, "README.md"));
    await assert.rejects(verifyWork(directory, directory), /the work holds no README\.md/);
    await writeFile(path.join(directory, "README.md"), readme());
    await rm(path.join(directory, "en"), { recursive: true });
    await assert.rejects(verifyWork(directory, directory), /the work holds no language/);
  });
});

test("a work's README is headed by its title and names its pin", async () => {
  await withDirectory(async (directory) => {
    await writeWork(directory);
    assert.equal(await verifyWork(directory, directory), "shop");
    for (const [body, refusal] of [
      [readme("shop"), /README\.md is not headed "# Shop"/u],
      [readme("Shop", "b".repeat(40)), /README\.md does not name the pinned revision a{40}/u],
      [readme("Shop", "a".repeat(7)), /README\.md does not name the pinned revision a{40}/u],
    ]) {
      await writeFile(path.join(directory, "README.md"), body);
      await assert.rejects(verifyWork(directory, directory), refusal);
    }
    // The model's title is trimmed before it is set against the heading.
    await writeWork(directory, { en: { ...model("shop"), title: " Shop " } });
    assert.equal(await verifyWork(directory, directory), "shop");
    // A byte-order mark and CRLF line endings leave the heading the same.
    await writeFile(
      path.join(directory, "README.md"),
      `\uFEFF${readme().replaceAll("\n", "\r\n")}`,
    );
    assert.equal(await verifyWork(directory, directory), "shop");
  });
});

test("a work's term table is headed by its title and names its pin", async () => {
  await withDirectory(async (directory) => {
    await writeWork(directory, { en: model("shop"), zh: chinese });
    await writeFile(path.join(directory, "concepts.md"), termTable());
    assert.equal(await verifyWork(directory, directory), "shop");
    for (const [body, refusal] of [
      [
        termTable("Shop").replace(": term renderings", " concepts"),
        /concepts\.md is not headed "# Shop: term renderings"/u,
      ],
      [termTable("商店"), /concepts\.md is not headed "# Shop: term renderings"/u],
      [
        termTable("Shop", "b".repeat(40)),
        /concepts\.md does not name the pinned revision aaaaaaa/u,
      ],
    ]) {
      await writeFile(path.join(directory, "concepts.md"), body);
      await assert.rejects(verifyWork(directory, directory), refusal);
    }
    // A byte-order mark and CRLF line endings leave the heading the same.
    await writeFile(
      path.join(directory, "concepts.md"),
      `\uFEFF${termTable().replaceAll("\n", "\r\n")}`,
    );
    assert.equal(await verifyWork(directory, directory), "shop");
  });
});

test("a work states its overview in its model, and holds no composition", async () => {
  await withDirectory(async (directory) => {
    const english = path.join(directory, "en");
    const orders = { id: "orders", title: "Orders", summary: "Orders reach the warehouse." };
    await writeWork(directory, { en: { ...model("shop"), overview: stated, views: [orders] } });
    assert.equal(await verifyWork(directory, directory), "shop");
    // A composition beside the model is no work file, whether or not the model names it.
    await writeFile(path.join(english, "overview.typ"), '#import "/archpub/house.typ": *\n');
    await assert.rejects(verifyWork(directory, directory), /en\/overview\.typ is not a work file/);
    await writeModel(english, { ...model("shop"), overview: "overview.typ" });
    await assert.rejects(
      verifyWork(directory, directory),
      /the overview overview\.typ names a composition, which the publisher retired/,
    );
    await rm(path.join(english, "overview.typ"));
    for (const overview of [3, null, ["a claim"]]) {
      await writeModel(english, { ...model("shop"), overview });
      await assert.rejects(
        verifyWork(directory, directory),
        /the overview is not a statement in the model/,
      );
    }
  });
});

test("a work may hold the guide its model names in a directory of its own", async () => {
  await withDirectory(async (directory) => {
    const english = path.join(directory, "en");
    const missing = /en: the guide guide\/guide\.archify\.md is missing/;
    const guideDirectory = path.join(english, "guide");
    await writeWork(directory, { en: guided(model("shop")) });
    await assert.rejects(verifyWork(directory, directory), missing);
    await mkdir(guideDirectory);
    await writeFile(path.join(guideDirectory, "parts.architecture.json"), "{}\n");
    await assert.rejects(verifyWork(directory, directory), missing);
    await writeFile(path.join(guideDirectory, "guide.archify.md"), guideDraft);
    assert.equal(await verifyWork(directory, directory), "shop");
    await mkdir(path.join(guideDirectory, "parts"));
    await assert.rejects(
      verifyWork(directory, directory),
      /parts in the guide's directory is not a regular file/,
    );
    await rm(path.join(guideDirectory, "parts"), { recursive: true });
    await symlink("parts.architecture.json", path.join(guideDirectory, "link.json"));
    await assert.rejects(
      verifyWork(directory, directory),
      /link\.json in the guide's directory is not a regular file/,
    );
    await rm(path.join(guideDirectory, "link.json"));
    await writeModel(english, model("shop"));
    await assert.rejects(verifyWork(directory, directory), /en\/guide is not a work file/);
    for (const guide of [
      "guide.archify.md",
      "../guide/guide.archify.md",
      "./guide/guide.archify.md",
      "guide/parts/guide.archify.md",
      "guide/guide.md",
      "guide/.archify.md",
      3,
    ]) {
      await writeModel(english, { ...model("shop"), guide });
      await assert.rejects(
        verifyWork(directory, directory),
        /is not an Archify draft in a directory of its own/,
      );
    }
  });
});

test("two works may not publish under one id", async () => {
  await withDirectory(async (directory) => {
    await writeWork(path.join(directory, "first"));
    await writeWork(path.join(directory, "second"));
    await assert.rejects(
      verifyPublications(directory, directory),
      /second and first both publish shop/,
    );
  });
});

test("custody refuses corrupt identity, escaping paths and unsupported storage", async () => {
  await withDirectory(async (directory) => {
    const git = (...args) =>
      execFileSync("git", args, {
        cwd: directory,
        env: Object.fromEntries(
          Object.entries(process.env).filter(([name]) => !name.startsWith("GIT_")),
        ),
        timeout: 10000,
        stdio: ["ignore", "pipe", "pipe"],
      })
        .toString("utf8")
        .trim();
    const body = Buffer.from(JSON.stringify({ schema: "architecture.claim-model/v2" }));
    await writeFile(path.join(directory, "original.json"), body);
    git("init", "--quiet");
    git("add", "--", "original.json");
    git(
      "-c",
      "core.hooksPath=",
      "-c",
      "commit.gpgsign=false",
      "-c",
      "user.name=Fixture",
      "-c",
      "user.email=fixture@example.invalid",
      "commit",
      "--quiet",
      "-m",
      "original input",
    );
    const local = { source: "original.json", target: "original.json", bytes: body.length };
    const source = {
      sourceCommit: git("rev-parse", "HEAD"),
      sourceTree: git("rev-parse", "HEAD^{tree}"),
      preservationCommit: git("rev-parse", "HEAD"),
      members: [{ ...local, sha256: sha256(body) }],
    };
    await writeFile(path.join(directory, "source.json"), JSON.stringify(source));
    await verifyCustody(directory, directory);
    await rm(path.join(directory, "original.json"));
    source.members[0].storage = "git";
    await writeFile(path.join(directory, "source.json"), JSON.stringify(source));
    await verifyCustody(directory, directory);
    for (const [mutate, refusal] of [
      [(copy) => (copy.sourceCommit = "unbound"), /sourceCommit is not a full commit/],
      [(copy) => (copy.sourceTree = "b".repeat(63)), /sourceTree is not a full tree/],
      [
        (copy) => (copy.preservationCommit = "b".repeat(41)),
        /preservationCommit is not a full commit/,
      ],
      [(copy) => copy.members.push({ ...copy.members[0] }), /original\.json is listed twice/],
      [(copy) => (copy.members[0].target = "../outside.json"), /\.\.\/outside\.json is outside/],
      [(copy) => (copy.members[0].storage = "runtime"), /the storage runtime is not supported/],
      [(copy) => (copy.members[0].bytes += 1), /original\.json holds \d+ bytes, not \d+/],
      [(copy) => (copy.members[0].sha256 = "0".repeat(64)), /original\.json has another digest/],
      [(copy) => delete copy.members[0].storage, { code: "ENOENT" }],
      [(copy) => copy.members.push(null), /a member is not an object/],
    ]) {
      const copy = structuredClone(source);
      mutate(copy);
      await writeFile(path.join(directory, "source.json"), JSON.stringify(copy));
      await assert.rejects(verifyCustody(directory, directory), refusal);
    }
    await writeFile(path.join(directory, "source.json"), "[]");
    await assert.rejects(
      verifyCustody(directory, directory),
      /the custody record is not an object/,
    );
    // A relative work directory names its members from the process directory.
    await writeFile(path.join(directory, "source.json"), JSON.stringify(source));
    await verifyCustody(path.relative(process.cwd(), directory), directory);
    // A SHA-256 repository names its objects by 64 hexadecimal characters, as a model's pin may.
    await writeFile(path.join(directory, "original.json"), body);
    const wide = structuredClone(source);
    delete wide.members[0].storage;
    for (const key of ["sourceCommit", "sourceTree", "preservationCommit"])
      wide[key] = "b".repeat(64);
    await writeFile(path.join(directory, "source.json"), JSON.stringify(wide));
    await verifyCustody(directory, directory);
    // A JSON member that does not parse is refused, naming the member.
    const broken = Buffer.from("{ not json");
    const unparsable = {
      ...wide,
      members: [
        {
          source: "broken.json",
          target: "broken.json",
          bytes: broken.length,
          sha256: sha256(broken),
        },
      ],
    };
    await writeFile(path.join(directory, "broken.json"), broken);
    await writeFile(path.join(directory, "source.json"), JSON.stringify(unparsable));
    await assert.rejects(verifyCustody(directory, directory), /broken\.json is not valid JSON/);
  });
});

test("the question table holds entries with a unique id, a lens, the roles that ask and a question", async (t) => {
  const table = path.join(root, "questions/question-table.json");
  const entries = await verifyQuestionTable(table);
  assert.ok(entries.length > 0);
  const source = JSON.parse(await readFile(table, "utf8"));
  const directory = await mkdtemp(path.join(os.tmpdir(), "publications-questions-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  for (const [mutate, message] of [
    [(copy) => copy.entries.push({ ...copy.entries[0] }), /the entry what-it-is is named twice/u],
    [(copy) => copy.entries.push("plain"), /an entry of the question table is not an object/u],
    [(copy) => copy.entries.push(null), /an entry of the question table is not an object/u],
    [(copy) => (copy.entries[0].id = ["a"]), /the entry id a is not a lower-case slug/u],
    [(copy) => (copy.entries[0].id = 7), /the entry id 7 is not a lower-case slug/u],
    [(copy) => (copy.entries[0].asks = []), /no role asks the entry what-it-is/u],
    [(copy) => (copy.entries[0].lens = "style"), /the entry what-it-is names no known lens/u],
    [(copy) => (copy.entries[0].question = " "), /the entry what-it-is has no question/u],
    [
      (copy) => (copy.entries[0].asks = ["reviewer"]),
      /the entry what-it-is names the unknown role reviewer/u,
    ],
  ]) {
    const copy = structuredClone(source);
    mutate(copy);
    const file = path.join(directory, "table.json");
    await writeFile(file, JSON.stringify(copy));
    await assert.rejects(verifyQuestionTable(file), message);
  }
});

test("a work's Chinese text names roles, not kinds of holder", async () => {
  const presumes = /人员|审阅人/u;
  const found = [];
  const works = path.join(root, "publications");
  for (const work of await readdir(works, { withFileTypes: true })) {
    if (!work.isDirectory()) continue;
    const files = [path.join(works, work.name, "concepts.md")];
    const chineseDirectory = path.join(works, work.name, "zh");
    let entries = [];
    try {
      entries = await readdir(chineseDirectory, { withFileTypes: true, recursive: true });
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
    for (const entry of entries)
      if (entry.isFile()) files.push(path.join(entry.parentPath, entry.name));
    for (const file of files) {
      let text;
      try {
        text = await readFile(file, "utf8");
      } catch (error) {
        if (error.code !== "ENOENT") throw error;
        continue;
      }
      for (const [index, line] of text.split("\n").entries())
        if (presumes.test(line)) found.push(`${path.relative(root, file)}:${index + 1}`);
    }
  }
  assert.deepEqual(found, []);
});

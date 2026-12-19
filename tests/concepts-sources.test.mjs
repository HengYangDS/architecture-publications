import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdir, mkdtemp, rm, symlink, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { sourcesOf, verifyConceptsSources } from "../tools/verification/concepts-sources.mjs";
import { chinese, model, termTable, writeWork } from "./fixtures/works.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const script = path.join(root, "tools/verification/concepts-sources.mjs");
const table = (rows) => `${termTable()}${rows.join("\n")}\n`;

test("a term table's Source cells yield their code spans and the lines they stand on", () => {
  const concepts = table([
    "| term | 术语 | `docs/a.md`, `src/` |",
    "| other | 其他 | `model.json` kinds; `docs/b.md` (note) |",
    "| plain | 平文 | brief (approved); `README.md` |",
  ]);
  assert.deepEqual(sourcesOf(concepts), [
    { source: "docs/a.md", line: 6 },
    { source: "src/", line: 6 },
    { source: "model.json", line: 7 },
    { source: "docs/b.md", line: 7 },
    { source: "README.md", line: 8 },
  ]);
  assert.throws(() => sourcesOf("| a | b |\n"), /line 1 is not a three-column row/);
});

test("every code span of a Source cell is a path at the pinned revision", async (t) => {
  const checkout = await mkdtemp(path.join(os.tmpdir(), "concepts-repo-"));
  const work = await mkdtemp(path.join(os.tmpdir(), "concepts-work-"));
  t.after(() => rm(checkout, { recursive: true, force: true }));
  t.after(() => rm(work, { recursive: true, force: true }));
  const git = (...args) =>
    execFileSync("git", args, {
      cwd: checkout,
      env: Object.fromEntries(
        Object.entries(process.env).filter(([name]) => !name.startsWith("GIT_")),
      ),
      timeout: 10000,
      stdio: ["ignore", "pipe", "pipe"],
    })
      .toString("utf8")
      .trim();
  await mkdir(path.join(checkout, "docs"));
  await mkdir(path.join(checkout, "src"));
  await writeFile(path.join(checkout, "docs", "a.md"), "a\n");
  await writeFile(path.join(checkout, "src", "x.js"), "x\n");
  await writeFile(path.join(checkout, "README.md"), "readme\n");
  git("init", "--quiet");
  git("add", "--", "docs", "src", "README.md");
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
    "source",
  );
  const revision = git("rev-parse", "HEAD");
  const pin = (body) => ({ ...body, repository: { name: "shop", revision } });
  await writeWork(work, { en: pin(model("shop")), zh: pin(chinese) });
  await writeFile(
    path.join(work, "concepts.md"),
    table([
      "| term | 术语 | `docs/a.md`, `src/`, `README.md` |",
      "| plain | 平文 | model.json kinds; brief (approved) |",
    ]),
  );
  const sources = await verifyConceptsSources(work, checkout);
  assert.deepEqual(
    sources.map(({ source }) => source),
    ["docs/a.md", "src/", "README.md"],
  );
  const run = (file, ...args) =>
    execFileSync(process.execPath, [file, ...args], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    });
  assert.match(run(script, work, "--repo", checkout), /3 sources exist at the pin/);
  // The command also runs through a symbolic link, as a checkout under /tmp on macOS is reached.
  const link = path.join(work, "concepts-sources.mjs");
  await symlink(script, link);
  assert.match(run(link, work, "--repo", checkout), /3 sources exist at the pin/);
  // A path the revision lacks, and a source that is not a path, are named with their line.
  await writeFile(
    path.join(work, "concepts.md"),
    table(["| term | 术语 | `docs/missing.md`, `model.json` |"]),
  );
  await assert.rejects(
    verifyConceptsSources(work, checkout),
    /cites at [0-9a-f]{7} paths the checkout lacks: docs\/missing\.md \(line 6\), model\.json \(line 6\)/,
  );
  assert.throws(
    () => run(script, work, "--repo", checkout),
    (error) =>
      error.status === 1 && /paths the checkout lacks: docs\/missing\.md/.test(error.stderr),
  );
  assert.throws(
    () => run(script, work),
    (error) => error.status === 2 && /--repo <checkout>/.test(error.stderr),
  );
  assert.throws(
    () => run(script, work, "--repo", checkout, "extra"),
    (error) => error.status === 2,
  );
  // A checkout that does not hold the pinned commit cannot vouch for its paths.
  const unpinned = (body) => ({ ...body, repository: { name: "shop", revision: "b".repeat(40) } });
  await writeFile(path.join(work, "concepts.md"), table(["| term | 术语 | `docs/a.md` |"]));
  await writeWork(work, { en: unpinned(model("shop")), zh: unpinned(chinese) });
  await assert.rejects(
    verifyConceptsSources(work, checkout),
    /the checkout does not hold the pinned commit b{40}/,
  );
  // A SHA-256 commit is a full pin too: the checkout lacks it, and the refusal names the whole revision.
  const sha256Pin = "d".repeat(64);
  const sha256PinOf = (body) => ({ ...body, repository: { name: "shop", revision: sha256Pin } });
  await writeWork(work, { en: sha256PinOf(model("shop")), zh: sha256PinOf(chinese) });
  await assert.rejects(
    verifyConceptsSources(work, checkout),
    new RegExp(`the checkout does not hold the pinned commit ${sha256Pin}`),
  );
  // A directory that is not a checkout is named as such.
  const plain = await mkdtemp(path.join(os.tmpdir(), "concepts-plain-"));
  t.after(() => rm(plain, { recursive: true, force: true }));
  await assert.rejects(verifyConceptsSources(work, plain), /is not a Git checkout/);
});

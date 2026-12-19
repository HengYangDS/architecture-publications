import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { realpathSync } from "node:fs";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REVISION = /^([0-9a-f]{40}|[0-9a-f]{64})$/u;
const CODE_SPAN = /`([^`]+)`/gu;

/** The code spans of each Source cell of a term table, with the line they stand on. */
export function sourcesOf(concepts) {
  const sources = [];
  for (const [index, line] of concepts.split("\n").entries()) {
    if (!line.startsWith("|")) continue;
    const cells = line
      .split("|")
      .slice(1, -1)
      .map((cell) => cell.trim());
    assert.equal(cells.length, 3, `concepts.md line ${index + 1} is not a three-column row`);
    for (const [, source] of cells[2].matchAll(CODE_SPAN))
      sources.push({ source, line: index + 1 });
  }
  return sources;
}

/** The pinned revision of a work: the one its first language's model names. */
export async function pinnedRevision(workDirectory) {
  const languages = (await readdir(workDirectory, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  for (const language of languages) {
    let model;
    try {
      model = JSON.parse(await readFile(path.join(workDirectory, language, "model.json"), "utf8"));
    } catch (error) {
      if (error.code === "ENOENT") continue;
      throw error;
    }
    const revision = model.repository?.revision;
    assert.match(revision ?? "", REVISION, `${language}/model.json pins no full revision`);
    return revision;
  }
  assert.fail(`${workDirectory} holds no language`);
}

const git = (checkout, ...args) =>
  execFileSync("git", ["-C", checkout, ...args], {
    timeout: 10000,
    stdio: ["ignore", "pipe", "pipe"],
  });

/**
 * Verify that every code span in a work's term-table Source column is a path of the described repository at the
 * work's pinned revision, as the checkout holds it, and return the sources checked.
 */
export async function verifyConceptsSources(workDirectory, checkout) {
  const revision = await pinnedRevision(workDirectory);
  try {
    git(checkout, "cat-file", "-e", `${revision}^{commit}`);
  } catch {
    let repository = true;
    try {
      git(checkout, "rev-parse", "--git-dir");
    } catch {
      repository = false;
    }
    assert.fail(
      repository
        ? `the checkout does not hold the pinned commit ${revision}`
        : `${checkout} is not a Git checkout`,
    );
  }
  let table;
  try {
    table = await readFile(path.join(workDirectory, "concepts.md"), "utf8");
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    assert.fail(`${path.basename(workDirectory)} holds no concepts.md`);
  }
  const sources = sourcesOf(table);
  const missing = sources.filter(({ source }) => {
    try {
      git(checkout, "cat-file", "-e", `${revision}:${source}`);
      return false;
    } catch {
      return true;
    }
  });
  assert.ok(
    missing.length === 0,
    `${path.basename(workDirectory)} cites at ${revision.slice(0, 7)} paths the checkout lacks: ${missing
      .map(({ source, line }) => `${source} (line ${line})`)
      .join(", ")}`,
  );
  return sources;
}

// Both sides resolve symbolic links: /tmp is one on macOS, and Node reports this file by its real path.
const isMain =
  process.argv[1] &&
  realpathSync(fileURLToPath(import.meta.url)) === realpathSync(path.resolve(process.argv[1]));
if (isMain) {
  const args = process.argv.slice(2);
  const [work, flag, checkout] = args;
  if (args.length !== 3 || !work || flag !== "--repo" || !checkout) {
    console.error(
      "usage: node tools/verification/concepts-sources.mjs <work-directory> --repo <checkout>",
    );
    process.exit(2);
  }
  try {
    const sources = await verifyConceptsSources(work, checkout);
    console.log(`${work}: ${sources.length} sources exist at the pin`);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

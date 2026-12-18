import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtemp, rm, symlink, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { verifyCustody, verifyModel } from "../tools/verification/publication-inputs.mjs";
import { model, style, withDirectory, writeModel } from "./fixtures/works.mjs";

const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");
const git = (directory, ...args) =>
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

test("custody refuses corrupt identity, escaping paths and unsupported storage", async () => {
  await withDirectory(async (directory) => {
    const body = Buffer.from(JSON.stringify({ schema: "architecture.claim-model/v2" }));
    await writeFile(path.join(directory, "original.json"), body);
    git(directory, "init", "--quiet");
    git(directory, "add", "--", "original.json");
    git(
      directory,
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
      sourceCommit: git(directory, "rev-parse", "HEAD"),
      sourceTree: git(directory, "rev-parse", "HEAD^{tree}"),
      preservationCommit: git(directory, "rev-parse", "HEAD"),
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
      [
        (copy) => (copy.preservationCommit = "c".repeat(40)),
        /original\.json cannot be read from the preservation commit c{40}/,
      ],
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

test("custody reads a git-held member of a SHA-256 repository", async () => {
  await withDirectory(async (directory) => {
    const body = Buffer.from(JSON.stringify({ schema: "architecture.claim-model/v2" }));
    await writeFile(path.join(directory, "original.json"), body);
    git(directory, "init", "--quiet", "--object-format=sha256");
    git(directory, "add", "--", "original.json");
    git(
      directory,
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
    const commit = git(directory, "rev-parse", "HEAD");
    assert.match(commit, /^[0-9a-f]{64}$/);
    await rm(path.join(directory, "original.json"));
    const source = {
      sourceCommit: commit,
      sourceTree: git(directory, "rev-parse", "HEAD^{tree}"),
      preservationCommit: commit,
      members: [
        {
          source: "original.json",
          target: "original.json",
          bytes: body.length,
          sha256: sha256(body),
          storage: "git",
        },
      ],
    };
    await writeFile(path.join(directory, "source.json"), JSON.stringify(source));
    await verifyCustody(directory, directory);
  });
});

test("custody and a model's style file resolve inside the work directory, links included", async (t) => {
  await withDirectory(async (directory) => {
    const elsewhere = await mkdtemp(path.join(os.tmpdir(), "publication-inputs-outside-"));
    t.after(() => rm(elsewhere, { recursive: true, force: true }));
    const body = Buffer.from(JSON.stringify({ schema: "architecture.claim-model/v2" }));
    await writeFile(path.join(elsewhere, "outside.json"), body);
    await writeFile(path.join(elsewhere, "style.json"), JSON.stringify(style));
    await writeFile(path.join(directory, "original.json"), body);
    await symlink(path.join(elsewhere, "outside.json"), path.join(directory, "outside-link.json"));
    await symlink(path.join(directory, "original.json"), path.join(directory, "inside-link.json"));
    const record = (target) => ({
      sourceCommit: "a".repeat(40),
      sourceTree: "b".repeat(40),
      preservationCommit: "c".repeat(40),
      members: [{ source: "original.json", target, bytes: body.length, sha256: sha256(body) }],
    });
    await writeFile(
      path.join(directory, "source.json"),
      JSON.stringify(record("inside-link.json")),
    );
    await verifyCustody(directory, directory);
    await writeFile(
      path.join(directory, "source.json"),
      JSON.stringify(record("outside-link.json")),
    );
    await assert.rejects(verifyCustody(directory, directory), /outside-link\.json is outside/);
    // A member reached through a link is the same file as the member it names.
    const twice = record("original.json");
    twice.members.push({ ...twice.members[0], target: "inside-link.json" });
    await writeFile(path.join(directory, "source.json"), JSON.stringify(twice));
    await assert.rejects(verifyCustody(directory, directory), /inside-link\.json is listed twice/);
    await symlink(path.join(elsewhere, "style.json"), path.join(directory, "linked-style.json"));
    await writeModel(directory, { ...model("shop"), style: "linked-style.json" }, null);
    await assert.rejects(verifyModel(directory), /linked-style\.json is outside/);
  });
});

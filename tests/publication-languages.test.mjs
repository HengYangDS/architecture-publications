import assert from "node:assert/strict";
import { rename, rm, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { test } from "node:test";
import { verifyWork } from "../tools/verification/publication-inputs.mjs";
import {
  chinese,
  model,
  stated,
  statedInChinese,
  termTable,
  withDirectory,
  writeModel,
  writeWork,
} from "./fixtures/works.mjs";

test("the languages of a work state one overview, in other words", async () => {
  await withDirectory(async (directory) => {
    const write = (zh) =>
      writeWork(directory, {
        en: { ...model("shop"), overview: stated },
        zh: { ...chinese, overview: zh },
      });
    await writeFile(path.join(directory, "concepts.md"), termTable());
    await write(statedInChinese);
    assert.equal(await verifyWork(directory, directory), "shop");
    // Another identifier, a reference that one language lacks, and a list of another length.
    const renamed = structuredClone(statedInChinese);
    renamed.course.steps[1].id = "send";
    await write(renamed);
    await assert.rejects(
      verifyWork(directory, directory),
      /zh states another overview than en at \/overview\/course\/steps\/1\/id/,
    );
    const unlinked = structuredClone(statedInChinese);
    delete unlinked.course.steps[0].view;
    await write(unlinked);
    await assert.rejects(
      verifyWork(directory, directory),
      /zh states another overview than en at \/overview\/course\/steps\/0\/view/,
    );
    const longer = structuredClone(statedInChinese);
    longer.blocks[0].items.push(["发货", "一次发货"]);
    await write(longer);
    await assert.rejects(
      verifyWork(directory, directory),
      /zh states another overview than en at \/overview\/blocks\/0\/items/,
    );
    await write(undefined);
    await assert.rejects(
      verifyWork(directory, directory),
      /zh states another overview than en at \/overview/,
    );
  });
});

test("a work holds each language in a directory named by its model's language, with the same files", async () => {
  await withDirectory(async (directory) => {
    const [english, zh] = [path.join(directory, "en"), path.join(directory, "zh")];
    const guided = (body) => ({ ...body, guide: "guide/guide.archify.md" });
    await writeWork(directory, { en: guided(model("shop")), zh: guided(chinese) });
    for (const language of [english, zh]) {
      await mkdir(path.join(language, "guide"));
      await writeFile(path.join(language, "guide", "guide.archify.md"), "# Shop {#shop}\n");
      await writeFile(path.join(language, "guide", "parts.architecture.json"), "{}\n");
    }
    await assert.rejects(
      verifyWork(directory, directory),
      /a work in more than one language holds no concepts\.md/,
    );
    await writeFile(path.join(directory, "concepts.md"), termTable());
    assert.equal(await verifyWork(directory, directory), "shop");
    await rm(path.join(zh, "guide", "parts.architecture.json"));
    await assert.rejects(
      verifyWork(directory, directory),
      /zh lacks guide\/parts\.architecture\.json, which en holds/,
    );
    await writeFile(path.join(zh, "guide", "parts.architecture.json"), "{}\n");
    await writeFile(path.join(zh, "guide", "steps.workflow.json"), "{}\n");
    await assert.rejects(
      verifyWork(directory, directory),
      /zh holds guide\/steps\.workflow\.json, which en lacks/,
    );
    await rm(path.join(zh, "guide", "steps.workflow.json"));
    for (const [change, refusal] of [
      [{ locale: "en" }, /zh holds an en model/],
      [{ locale: undefined }, /zh\/model\.json names no locale the publisher reads/],
      [{ locale: "fr-FR" }, /zh\/model\.json names no locale the publisher reads/],
      [{ id: "store" }, /zh holds store, not en's shop/],
      [{ repository: { name: "shop", revision: "b".repeat(40) } }, /zh pins b{40}, not en's a{40}/],
    ]) {
      await writeModel(zh, { ...guided(chinese), ...change });
      await assert.rejects(verifyWork(directory, directory), refusal);
    }
    await writeModel(zh, guided(chinese));
    await rename(zh, path.join(directory, "zh-CN"));
    await assert.rejects(verifyWork(directory, directory), /: zh-CN is not a work file/);
  });
});

test("the languages of a work state each component's details alike, in other words", async () => {
  await withDirectory(async (directory) => {
    const detailed = (body, details) => ({
      ...body,
      components: [{ ...body.components[0], details }],
    });
    const english = { release: "11.0.0", follows: "SemVer 2.0.0" };
    await writeWork(directory, {
      en: detailed(model("shop"), english),
      zh: detailed(chinese, { release: "11.0.0", follows: "遵循 SemVer 2.0.0" }),
    });
    await writeFile(path.join(directory, "concepts.md"), termTable());
    assert.equal(await verifyWork(directory, directory), "shop");
    for (const [details, refusal] of [
      [
        { ...english, 版本: "11.0.0" },
        /zh states the details of orders as 3 \[11\.0\.0, 11\.0\.0, 2\.0\.0\], not en's 2 \[11\.0\.0, 2\.0\.0\]/,
      ],
      [
        { release: "10.3.0", follows: "SemVer 2.0.0" },
        /zh states the details of orders as 2 \[10\.3\.0, 2\.0\.0\]/,
      ],
      [{ release: "0.2.0-beta.12", follows: "SemVer 2.0.0" }, /\[0\.2\.0-beta\.12, 2\.0\.0\]/],
    ]) {
      await writeModel(path.join(directory, "zh"), detailed(chinese, details));
      await assert.rejects(verifyWork(directory, directory), refusal);
    }
  });
});

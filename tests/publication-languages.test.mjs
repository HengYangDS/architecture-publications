import assert from "node:assert/strict";
import { rename, rm, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { test } from "node:test";
import { verifyWork } from "../tools/verification/publication-inputs.mjs";
import {
  chinese,
  guided,
  model,
  stated,
  statedInChinese,
  termTable,
  withDirectory,
  writeGuide,
  writeModel,
  writeWork,
} from "./fixtures/works.mjs";

test("the languages of a work state one overview, in other words", async () => {
  await withDirectory(async (directory) => {
    const orders = { id: "orders", title: "Orders", summary: "Orders reach the warehouse." };
    const write = (zh) =>
      writeWork(directory, {
        en: { ...model("shop"), overview: stated, views: [orders] },
        zh: { ...chinese, overview: zh, views: [orders] },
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
    // zh names the view in a block instead of the step, so the view is reached and the step differs.
    const unlinked = structuredClone(statedInChinese);
    delete unlinked.course.steps[0].view;
    unlinked.blocks.push({ title: "订单", items: [], view: "orders" });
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
      /zh states another overview than en at \/overview\/blocks\/0\/items$/,
    );
    await writeWork(directory, {
      en: { ...model("shop"), overview: stated, views: [orders] },
      zh: { ...chinese },
    });
    await assert.rejects(
      verifyWork(directory, directory),
      /zh states another overview than en at \/overview$/,
    );
  });
});

test("a work in one language holds its guide figure in its model's locale", async () => {
  await withDirectory(async (directory) => {
    await writeWork(directory, { en: guided(model("shop")) });
    await writeGuide(directory, "en");
    const figure = path.join(directory, "en", "guide", "parts.architecture.json");
    await writeFile(figure, JSON.stringify({ meta: { locale: "en" } }));
    assert.equal(await verifyWork(directory, directory), "shop");
    await writeFile(figure, JSON.stringify({ meta: { locale: "zh-CN" } }));
    await assert.rejects(
      verifyWork(directory, directory),
      /en\/guide\/parts\.architecture\.json is in zh-CN, not its model's en/,
    );
    for (const body of ["null", "[]", "7"]) {
      await writeFile(figure, body);
      await assert.rejects(
        verifyWork(directory, directory),
        /en\/guide\/parts\.architecture\.json is not a guide figure/,
      );
    }
  });
});

test("a work holds each language in a directory named by its model's language, with the same files", async () => {
  await withDirectory(async (directory) => {
    const [englishDirectory, zhDirectory] = [
      path.join(directory, "en"),
      path.join(directory, "zh"),
    ];
    // Each figure names its language's locale.
    const figure = (locale) => JSON.stringify({ meta: { locale } });
    await writeWork(directory, { en: guided(model("shop")), zh: guided(chinese) });
    for (const language of ["en", "zh"]) {
      await writeGuide(directory, language);
      await writeFile(
        path.join(directory, language, "guide", "parts.architecture.json"),
        figure(language === "zh" ? "zh-CN" : "en"),
      );
    }
    await assert.rejects(
      verifyWork(directory, directory),
      /a work in more than one language holds no concepts\.md/,
    );
    await writeFile(path.join(directory, "concepts.md"), termTable());
    assert.equal(await verifyWork(directory, directory), "shop");
    await rm(path.join(zhDirectory, "guide", "parts.architecture.json"));
    await assert.rejects(
      verifyWork(directory, directory),
      /zh lacks guide\/parts\.architecture\.json, which en holds/,
    );
    await writeFile(path.join(zhDirectory, "guide", "parts.architecture.json"), figure("zh-CN"));
    await writeFile(path.join(zhDirectory, "guide", "steps.workflow.json"), "{}\n");
    await assert.rejects(
      verifyWork(directory, directory),
      /zh holds guide\/steps\.workflow\.json, which en lacks/,
    );
    await rm(path.join(zhDirectory, "guide", "steps.workflow.json"));
    for (const [change, refusal] of [
      [{ locale: "en" }, /zh holds an en model/],
      [{ locale: undefined }, /zh\/model\.json names no locale the publisher reads/],
      [{ locale: "fr-FR" }, /zh\/model\.json names no locale the publisher reads/],
      [{ id: "store" }, /zh holds store, not en's shop/],
      [{ repository: { name: "shop", revision: "b".repeat(40) } }, /zh pins b{40}, not en's a{40}/],
    ]) {
      await writeModel(zhDirectory, { ...guided(chinese), ...change });
      await assert.rejects(verifyWork(directory, directory), refusal);
    }
    await writeModel(zhDirectory, guided(chinese));
    await rename(zhDirectory, path.join(directory, "zh-CN"));
    await assert.rejects(verifyWork(directory, directory), /: zh-CN is not a work file/);
  });
});

test("the languages of a work state each guide figure alike, in other words", async () => {
  await withDirectory(async (directory) => {
    const figure = (locale, words) => ({
      diagram_type: "lifecycle",
      meta: { title: words[0], locale },
      states: [
        { id: "open", label: words[1], sources: [{ path: "orders.go", line: 4, end_line: 9 }] },
        { id: "shipped", label: words[2] },
      ],
      transitions: [{ from: "open", to: "shipped", label: words[3] }],
    });
    const english = figure("en", ["An order's life", "open", "shipped", "ship"]);
    const chineseFigure = figure("zh-CN", ["订单的一生", "已下单", "已发货", "发货"]);
    const writeFigure = (language, body) =>
      writeFile(
        path.join(directory, language, "guide", "order.lifecycle.json"),
        JSON.stringify(body),
      );
    await writeWork(directory, { en: guided(model("shop")), zh: guided(chinese) });
    await writeFile(path.join(directory, "concepts.md"), termTable());
    for (const language of ["en", "zh"]) await writeGuide(directory, language);
    await writeFigure("en", english);
    await writeFigure("zh", chineseFigure);
    assert.equal(await verifyWork(directory, directory), "shop");
    const cited = structuredClone(chineseFigure);
    cited.states[0].sources[0].line = 5;
    const linked = structuredClone(chineseFigure);
    linked.transitions[0].from = "shipped";
    const keyed = { ...structuredClone(chineseFigure), layout: {} };
    const laned = structuredClone(chineseFigure);
    laned.states[1].lane = "warehouse";
    const untranslated = structuredClone(chineseFigure);
    untranslated.meta.locale = "en";
    for (const [body, refusal] of [
      [
        cited,
        /zh states guide\/order\.lifecycle\.json otherwise than en at \/states\/0\/sources\/0\/line/,
      ],
      [
        linked,
        /zh states guide\/order\.lifecycle\.json otherwise than en at \/transitions\/0\/from/,
      ],
      [keyed, /zh states guide\/order\.lifecycle\.json otherwise than en at \/layout/],
      [laned, /zh states guide\/order\.lifecycle\.json otherwise than en at \/states\/1\/lane/],
      [untranslated, /zh\/guide\/order\.lifecycle\.json is in en, not its model's zh-CN/],
    ]) {
      await writeFigure("zh", body);
      await assert.rejects(verifyWork(directory, directory), refusal);
    }
    // An attribute's name is a name in the code and agrees across languages; a span's name is a text.
    const attributed = (body, name) => ({
      ...body,
      states: [{ ...body.states[0], attributes: [{ name }] }, body.states[1]],
    });
    await writeFigure("en", attributed(english, "order_id"));
    await writeFigure("zh", attributed(chineseFigure, "order_ref"));
    await assert.rejects(
      verifyWork(directory, directory),
      /zh states guide\/order\.lifecycle\.json otherwise than en at \/states\/0\/attributes\/0\/name/,
    );
    const spanned = (body, words) => ({
      ...body,
      spans: [{ id: "s", name: words, service: words }],
    });
    await writeFigure("en", spanned(english, "ship it"));
    await writeFigure("zh", spanned(chineseFigure, "发货"));
    assert.equal(await verifyWork(directory, directory), "shop");
  });
});

test("the languages of a work state each component's details alike, in other words", async () => {
  await withDirectory(async (directory) => {
    const detailed = (body, details, more = []) => ({
      ...body,
      components: [{ ...body.components[0], details }, ...more],
    });
    const english = { release: "11.0.0", follows: "SemVer 2.0.0.", browser: "158.0.8127.88" };
    const zhDirectory = path.join(directory, "zh");
    await writeWork(directory, {
      en: detailed(model("shop"), english),
      zh: detailed(chinese, {
        版本: "11.0.0",
        遵循: "遵循 SemVer 2.0.0。",
        浏览器: "158.0.8127.88",
      }),
    });
    await writeFile(path.join(directory, "concepts.md"), termTable());
    assert.equal(await verifyWork(directory, directory), "shop");
    const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const shown = escape("3 [11.0.0, 158.0.8127.88, 2.0.0]");
    const detailsOf = (got) =>
      new RegExp(`zh states the details of orders as ${escape(got)}, not en's ${shown}`);
    for (const [details, refusal] of [
      [{ ...english, 收录: "三份记录" }, detailsOf("4 [11.0.0, 158.0.8127.88, 2.0.0]")],
      [{ ...english, release: "10.3.0" }, detailsOf("3 [10.3.0, 158.0.8127.88, 2.0.0]")],
      [
        { ...english, release: "0.2.0-beta.12" },
        detailsOf("3 [0.2.0-beta.12, 158.0.8127.88, 2.0.0]"),
      ],
      [{ ...english, browser: "158.0.8127.89" }, detailsOf("3 [11.0.0, 158.0.8127.89, 2.0.0]")],
    ]) {
      await writeModel(zhDirectory, detailed(chinese, details));
      await assert.rejects(verifyWork(directory, directory), refusal);
    }
    // zh states a component that en lacks.
    const ship = { id: "ship", label: "Ship", files: ["ship.go"] };
    await writeModel(zhDirectory, detailed(chinese, english, [ship]));
    await assert.rejects(
      verifyWork(directory, directory),
      /zh states the component ship, which en lacks/,
    );
    // zh lacks a component that en states, and states nothing en lacks.
    await writeWork(directory, {
      en: detailed(model("shop"), english, [ship]),
      zh: detailed(chinese, english),
    });
    await assert.rejects(
      verifyWork(directory, directory),
      /zh lacks the component ship, which en states/,
    );
  });
});

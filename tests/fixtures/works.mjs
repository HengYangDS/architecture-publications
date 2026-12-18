import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

/** A model's style, which version 5 keeps in a file beside it. */
export const style = {
  $schema: "https://architecture-publisher.local/schemas/style.json",
  palette: "indigo",
  kinds: { orders: { icon: "clipboard-list" } },
};

/** A minimal valid model of one work, in the given locale. */
export const model = (id, locale = "en") => ({
  format: "architecture-publisher.model",
  version: 5,
  style: "style.json",
  id,
  locale,
  title: "Shop",
  question: "How does an order reach the warehouse?",
  repository: { name: "shop", revision: "a".repeat(40) },
  components: [{ id: "orders", label: "Orders", files: ["orders.go"] }],
  relations: [],
});

/** Run with a fresh temporary directory, removed afterwards. */
export async function withDirectory(run) {
  const directory = await mkdtemp(path.join(os.tmpdir(), "publication-inputs-"));
  try {
    await run(directory);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}

/** Write a model into the given directory, and the style file its model names unless `styleBody` is null. */
export async function writeModel(directory, body, styleBody = style) {
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, "model.json"), JSON.stringify(body));
  if (typeof body.style === "string" && body.style.trim() && styleBody !== null)
    await writeFile(path.join(directory, body.style), JSON.stringify(styleBody));
}

export const chinese = { ...model("shop", "zh-CN"), title: "商店" };

/** A model with one view, named by a block of its overview. */
export const viewed = (body = model("shop")) => ({
  ...body,
  overview: { blocks: [{ title: "Orders", items: [], view: "overview" }] },
  views: [
    {
      id: "overview",
      title: "Overview",
      question: "What is in the shop?",
      summary: "Orders reach the warehouse.",
    },
  ],
});

/** The guide draft a work's model names, in a directory of its own. */
export const guideDraft = "# Shop {#shop}\n";

/** A model that names its guide. */
export const guided = (body) => ({ ...body, guide: "guide/guide.archify.md" });

/** Write a language's guide directory and its draft. */
export async function writeGuide(directory, language) {
  await mkdir(path.join(directory, language, "guide"), { recursive: true });
  await writeFile(path.join(directory, language, "guide", "guide.archify.md"), guideDraft);
}

/** A work's README, headed by its title and naming the revision it pins. */
export const readme = (title = "Shop", revision = "a".repeat(40)) =>
  `# ${title}\n\nThe model pins \`shop\` at \`${revision}\`.\n`;
/** A work's term table, headed by its title and naming its revision's first seven characters. */
export const termTable = (title = "Shop", revision = "a".repeat(40)) =>
  `# ${title}: term renderings\n\nSources are the files at \`${revision.slice(0, 7)}\`.\n\n| English | 中文 | Source |\n`;

/** Write a work: its README and, for each language, the model in that language's directory. */
export async function writeWork(directory, languages = { en: model("shop") }) {
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, "README.md"), readme());
  for (const [language, body] of Object.entries(languages))
    await writeModel(path.join(directory, language), body);
}

/** An overview's statement: a claim, a course of two steps with a line between them, and one list. */
const statement = (words) => ({
  claim: words[0],
  course: {
    steps: [
      { id: "order", label: words[1], view: "orders" },
      { id: "ship", label: words[2] },
    ],
    lines: [{ from: "ship", to: ["order"], label: words[3] }],
  },
  blocks: [{ title: words[4], items: [[words[5], words[6]]] }],
});
export const stated = statement([
  "Orders",
  "Order",
  "Ship",
  "again",
  "Terms",
  "order",
  "a request",
]);
export const statedInChinese = statement([
  "订单",
  "下单",
  "发货",
  "再来",
  "术语",
  "订单",
  "一项请求",
]);

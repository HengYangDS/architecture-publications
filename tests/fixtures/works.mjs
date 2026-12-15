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

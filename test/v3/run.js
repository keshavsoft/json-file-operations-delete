import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import * as operations from "../../src/index.js";

const testRoot = await mkdtemp(path.join(os.tmpdir(), "delete-v3-"));
const filePath = path.join(testRoot, "sample.json");

async function show(label, value) {
  console.log(`\n--- ${label} ---`);
  console.log(value);
}

try {
  await writeFile(filePath, JSON.stringify([
    { id: 1, name: "Alpha", group: "A" },
    { id: 2, name: "Beta", group: "B" },
    { id: 3, name: "Gamma", group: "A" }
  ], null, 2));

  console.log("V3 exports:", Object.keys(operations));
  await show("deleteById", await operations.deleteById(filePath, 2));
  await show("deleteByIds", await operations.deleteByIds(filePath, [1, 3]));
  await writeFile(filePath, JSON.stringify([{ id: 4, group: "A" }, { id: 5, group: "B" }]));
  await show("deleteByPath", await operations.deleteByPath(filePath, "group", "A"));
  await show("deleteAt", await operations.deleteAt(filePath, 0));
  await show("deleteAll", await operations.deleteAll(filePath));
  const finalContent = await readFile(filePath, "utf8");
  await show("Final JSON file content", JSON.parse(finalContent));
} finally {
  await rm(testRoot, { recursive: true, force: true });
}

import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { deleteByIds } from "../../../src/index.js";
import { readRows } from "../../../src/v1/file.js";

test("deleteByIds V1", async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), "ks-json-delete-"));
  const file = path.join(directory, "data.json");
  const fixture = new URL("./input/json/sample.json", import.meta.url);
  await writeFile(file, await readFile(fixture));
  try {
    const result = await deleteByIds(file, [1, 2]); assert.equal(result.length, 2);
    const persisted = await readRows(file); assert.equal(persisted.length, 0);
  } finally { await rm(directory, { recursive: true, force: true }); }
});

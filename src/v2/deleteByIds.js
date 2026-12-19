import { readRows, writeRows } from "./file.js";
export default async function deleteByIds(filePath, ids) {
  if (!Array.isArray(ids)) throw new TypeError("ids must be an array");
  const rows = await readRows(filePath);
  const wantedIds = new Set(ids);
  const deletedRows = rows.filter((row) => wantedIds.has(row.id));
  const remainingRows = rows.filter((row) => !wantedIds.has(row.id));
  await writeRows(filePath, remainingRows);
  return deletedRows;
}
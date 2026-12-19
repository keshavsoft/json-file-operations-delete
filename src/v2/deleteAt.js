import { readRows, writeRows } from "./file.js";
export default async function deleteAt(filePath, index) {
  if (!Number.isInteger(index) || index < 0) throw new RangeError("index must be a non-negative integer");
  const rows = await readRows(filePath);
  if (index >= rows.length) return null;
  const [deletedRow] = rows.splice(index, 1);
  await writeRows(filePath, rows);
  return deletedRow;
}
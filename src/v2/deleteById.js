import { readRows, writeRows } from "./file.js";
export default async function deleteById(filePath, id) {
  const rows = await readRows(filePath);
  const rowIndex = rows.findIndex((row) => row.id === id);
  if (rowIndex < 0) return null;
  const [deletedRow] = rows.splice(rowIndex, 1);
  await writeRows(filePath, rows);
  return deletedRow;
}
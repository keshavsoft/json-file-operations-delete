import { writeRows } from "./file.js";
export default async function deleteAll(filePath) {
  const emptyRows = [];
  await writeRows(filePath, emptyRows);
  return emptyRows;
}
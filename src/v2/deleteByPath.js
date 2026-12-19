import { readRows, writeRows } from "./file.js";
export default async function deleteByPath(filePath, propertyPath, value) {
  if (typeof propertyPath !== "string" || !propertyPath.trim()) throw new TypeError("propertyPath must be a non-empty string");
  const propertyKeys = propertyPath.split(".");
  const rows = await readRows(filePath);
  const matches = (row) => propertyKeys.reduce((currentValue, key) => currentValue == null ? undefined : currentValue[key], row) === value;
  const deletedRows = rows.filter(matches);
  const remainingRows = rows.filter((row) => !matches(row));
  await writeRows(filePath, remainingRows);
  return deletedRows;
}
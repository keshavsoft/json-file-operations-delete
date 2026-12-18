import { readRows, writeRows } from "./file.js";
export default async function deleteByIds(filePath, ids) { if (!Array.isArray(ids)) throw new TypeError("ids must be an array"); const wanted = new Set(ids); const rows = await readRows(filePath); const removed = rows.filter(row => wanted.has(row.id)); await writeRows(filePath, rows.filter(row => !wanted.has(row.id))); return removed; }

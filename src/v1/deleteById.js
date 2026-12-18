import { readRows, writeRows } from "./file.js";
export default async function deleteById(filePath, id) { const rows = await readRows(filePath); const index = rows.findIndex(row => row.id === id); if (index < 0) return null; const [removed] = rows.splice(index, 1); await writeRows(filePath, rows); return removed; }

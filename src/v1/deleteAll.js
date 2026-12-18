import { writeRows } from "./file.js";
export default async function deleteAll(filePath) { await writeRows(filePath, []); return []; }

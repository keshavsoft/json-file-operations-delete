# json-file-operations-delete

Version 3 of the delete operations for JSON-array files in Node.js.

[![npm version](https://img.shields.io/npm/v/json-file-operations-delete)](https://www.npmjs.com/package/json-file-operations-delete) [![GitHub](https://img.shields.io/badge/GitHub-KeshavSoft-181717?logo=github)](https://github.com/keshavsoft/json-file-operations-delete)

## Install

```bash
npm install json-file-operations-delete
```

Requires Node.js 20 or newer.

## Import

```js
import { deleteById, deleteByIds } from "json-file-operations-delete";
```

The package root exports the V3 implementation. The explicit V3 entry is also available:

```js
import { deleteById, deleteByIds } from "json-file-operations-delete/v3";
```

## Example

```js
const deleted = await deleteById("./data/receipts.json", 101);
console.log("Deleted row:", deleted);
```

All operations work with a JSON file containing an array of objects. A missing file is treated as an empty array by the shared file helper. Invalid JSON and unexpected data shapes are surfaced as errors.

## Exports

- `deleteById`
- `deleteByIds`
- `deleteByPath`
- `deleteAt`
- `deleteAll`

## Test

```bash
npm test
```

The V3 test runner uses readable `console.log` output and temporary JSON files; it does not use assertions.

## Documentation and links

- [Documentation](https://keshavsoft.github.io/json-file-operations-docs/delete.html)
- [GitHub repository](https://github.com/keshavsoft/json-file-operations-delete)
- [npm package](https://www.npmjs.com/package/json-file-operations-delete)
- [JSON File Operations documentation home](https://keshavsoft.github.io/json-file-operations-docs/)

## License

MIT — KeshavSoft.

# @keshavsoft/json-file-operations-delete

Versioned Node.js JSON-file delete actions. The package entry point is `src/index.js`; it re-exports the current implementation from `src/v1/index.js`.

## Install

```bash
npm install @keshavsoft/json-file-operations-delete
```

## API

```js
import { deleteById, deleteByIds, deleteByPath, deleteAt, deleteAll } from "@keshavsoft/json-file-operations-delete";
```

Every action is an individual function. See its source file for its arguments and return value. File paths are supplied by the caller; application-specific path resolution is intentionally outside this package.

## Tests

```bash
npm test
```

Each exposed function has its own `test/v1/{function}/` fixture and test.
# json-file-operations-delete

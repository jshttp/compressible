# compressible

[![NPM Version][npm-version-image]][npm-url]
[![NPM Downloads][npm-downloads-image]][npm-url]
[![Node.js Version][node-version-image]][node-version-url]
[![Build Status][ci-image]][ci-url]
[![Test Coverage][codecov-image]][codecov-url]

Compressible `Content-Type` / `mime` checking.

## Installation

```sh
$ npm install compressible
```

## API

```js
import { compressible } from "compressible";
```

### compressible(type)

Checks if the given `Content-Type` is compressible. The `type` argument is expected to be a MIME type or `Content-Type` string.

The module uses explicit compressibility flags from a bundled table generated from [`mime-db`](https://www.npmjs.com/package/mime-db). By default, it returns `true` for the following types:

- `text/*`
- `*+json`
- `*+text`
- `*+xml`

All other types default to `false`.

```js
compressible("text/html"); // => true
compressible("image/png"); // => false
compressible("application/x-unknown"); // => false
```

## Updating the table

After updating the pinned `mime-db` development dependency, run `npm run build:types` and commit the regenerated `src/types.ts`.

## License

[MIT](LICENSE)

[ci-image]: https://badgen.net/github/checks/jshttp/compressible/master?label=ci
[ci-url]: https://github.com/jshttp/compressible/actions?query=workflow%3ACI
[codecov-image]: https://codecov.io/gh/jshttp/compressible/branch/master/graph/badge.svg
[codecov-url]: https://codecov.io/gh/jshttp/compressible
[node-version-image]: https://badgen.net/npm/node/compressible
[node-version-url]: https://nodejs.org/en/download
[npm-downloads-image]: https://badgen.net/npm/dm/compressible
[npm-url]: https://npmjs.org/package/compressible
[npm-version-image]: https://badgen.net/npm/v/compressible

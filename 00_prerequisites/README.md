# 00 — Prerequisites

A 30-minute refresher on what every Express + TypeScript file you'll write is built on: types, modules, async, and the Node runtime itself.

If you already know these, skim the files and jump to module 01.

## Files (in order)

1. `ts_basics.js` — narrow vs wide types, `unknown` vs `any`, discriminated unions, `satisfies`.
2. `modern_js.js` — ESM imports, destructuring, optional chaining, nullish coalescing, spread.
3. `async_await.js` — Promises, `await`, `Promise.all` vs `allSettled`, when NOT to be async.
4. `node_runtime.js` — what `process`, `node:` builtins, and `package.json` actually do.

## Run them

```powershell
cd 00_prerequisites
node ts_basics.js
node modern_js.js
node async_await.js
node node_runtime.js
```

Each file prints small demonstrations to the console. Read the output and the source together.

## Then

- Fill the TODOs in `exercises.js`, then `node exercises.js` should print `All exercises passed.`
- Peek at `solutions.js` only after you've tried.
- Next: `01_express_basics/`.

## Mental model

TypeScript is JavaScript with types you erase before running. `tsx` does the erasing for you on the fly — no separate build step in development. In production you'd compile with `tsc` to plain `.js` first.

## Further reading

- TypeScript handbook: https://www.typescriptlang.org/docs/handbook/intro.html
- MDN — Using Promises: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises
- Node docs: https://nodejs.org/api/

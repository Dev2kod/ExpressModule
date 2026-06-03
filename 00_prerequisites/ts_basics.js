/**
 * TypeScript basics — the parts you'll use in every Express handler.
 *
 * Narrow vs wide types, `unknown` vs `any`, discriminated unions, `satisfies`.
 *
 * Run: node 00_prerequisites/ts_basics.js
 */

// 1. Primitives + literal narrowing
let title = 'hello';
const PORT = 3000; // literal type — narrower than `number`

// 2. Object shapes
const u = { id: 1, email: 'a@b.com', role: 'admin' };

// 3. `unknown` vs `any` — prefer `unknown` for input you don't trust
function parseEnv(raw) {
  if (typeof raw !== 'string') throw new Error('expected string');
  const n = Number(raw);
  if (Number.isNaN(n)) throw new Error('not a number');
  return n;
}

// 4. Discriminated unions — the engine of clean error handling
function divide(a, b) {
  if (b === 0) return { ok: false, error: 'div by zero' };
  return { ok: true, value: a / b };
}

const r = divide(10, 2);
if (r.ok) {
  // TS knows r.value exists here
  console.log('value:', r.value);
} else {
  // TS knows r.error exists here
  console.log('error:', r.error);
}
// 5. `satisfies` — type-check a value WITHOUT widening it
const config = {
  port: 3000,
  env: 'development',
  features: ['auth', 'uploads'],
};
// `config.env` is still the literal "development", not just `string`.
console.log('config.env:', config.env);

// 6. Generics — write once, type-safe everywhere
function first(arr) {
  return arr[0];
}
const x = first([1, 2, 3]);
console.log('first:', x);

console.log('ts_basics done.');

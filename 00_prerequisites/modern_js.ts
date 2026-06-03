/**
 * Modern JavaScript features you'll lean on in Express code.
 *
 * ESM modules, destructuring, optional chaining, nullish coalescing, spread.
 *
 * Run: npx tsx 00_prerequisites/modern_js.ts
 */

import { randomUUID } from 'node:crypto';

// 1. Destructuring — pull fields out of objects and arrays
const req = { params: { id: '42' }, query: { sort: 'asc' } };
const { params: { id }, query: { sort } } = req;
console.log('id:', id, 'sort:', sort);

// 2. Optional chaining (?.) — read deep paths without crashes
const maybeUser: { profile?: { name?: string } } = {};
console.log('name:', maybeUser.profile?.name); // undefined, no crash

// 3. Nullish coalescing (??) — fall back ONLY on null/undefined (not 0 or '')
const port = process.env.PORT ?? '3000';
console.log('port:', port);
const count = 0;
console.log('count fallback:', count ?? 10); // 0, not 10
console.log('count fallback ||:', count || 10); // 10 — the bug `??` fixes

// 4. Spread / rest — combine and split objects and arrays
const base = { id: 1, name: 'a' };
const enriched = { ...base, role: 'admin' };
console.log('enriched:', enriched);

function tail<T>(...xs: T[]): T[] {
  return xs.slice(1);
}
console.log('tail:', tail(1, 2, 3, 4));

// 5. Template literals — interpolation + multiline
const route = '/items';
const url = `http://localhost:3000${route}?id=${randomUUID()}`;
console.log('url:', url);

// 6. Modules — ESM (this project) vs CommonJS (legacy)
// This file uses ESM: `import x from 'y'` and `export ...`.
// CommonJS uses: `const x = require('y')` and `module.exports = ...`.
// The `"type": "module"` field in package.json picks ESM.

console.log('modern_js done.');

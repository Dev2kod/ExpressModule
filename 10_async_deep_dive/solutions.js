/**
 * Async — solutions.
 *
 * Run: node 10_async_deep_dive/solutions.js
 */

import assert from 'node:assert/strict';

async function boundedMap(items, n, fn) {
  const out = new Array(items.length);
  let next = 0;
  async function worker() {
    while (true) {
      const i = next++;
      if (i >= items.length) return;
      out[i] = await fn(items[i]);
    }
  }
  await Promise.all(Array.from({ length: Math.max(1, n) }, worker));
  return out;
}

async function* csvOf(rows, columns) {
  yield columns.map(String).join(',');
  for await (const row of rows) {
    yield columns.map((c) => String(row[c])).join(',');
  }
}

async function main() {
  const t0 = Date.now();
  const out = await boundedMap([1, 2, 3, 4, 5, 6], 3, async (n) => {
    await new Promise((r) => setTimeout(r, 50));
    return n * 10;
  });
  assert.deepEqual(out, [10, 20, 30, 40, 50, 60]);
  assert.ok(Date.now() - t0 < 200);

  async function* rows() {
    yield { a: 1, b: 'x' };
    yield { a: 2, b: 'y' };
  }
  const lines = [];
  for await (const line of csvOf(rows(), ['a', 'b'])) lines.push(line);
  assert.deepEqual(lines, ['a,b', '1,x', '2,y']);

  console.log('All exercises passed.');
}

main();

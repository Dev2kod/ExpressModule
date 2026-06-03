/**
 * Prerequisites — solutions.
 *
 * Run: node 00_prerequisites/solutions.js
 */

import assert from 'node:assert/strict';

function safeJson(raw) {
  if (typeof raw !== 'string') return { ok: false, error: 'expected string' };
  try {
    return { ok: true, value: JSON.parse(raw) };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}

async function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('timeout')), ms);
  });
  try {
    return await Promise.race([promise, timeout]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function bounded(items, concurrency, fn) {
  const out = new Array(items.length);
  let next = 0;
  async function worker() {
    while (true) {
      const i = next++;
      if (i >= items.length) return;
      out[i] = await fn(items[i]);
    }
  }
  const workers = Array.from({ length: Math.max(1, concurrency) }, worker);
  await Promise.all(workers);
  return out;
}

async function main() {
  assert.deepEqual(safeJson('{"a":1}'), { ok: true, value: { a: 1 } });
  assert.equal(safeJson('not json').ok, false);
  assert.equal(safeJson(42).ok, false);

  assert.equal(await withTimeout(Promise.resolve('hi'), 100), 'hi');
  await assert.rejects(
    withTimeout(new Promise((r) => setTimeout(() => r('late'), 200)), 50),
    /timeout/
  );

  const t0 = Date.now();
  const out = await bounded([1, 2, 3, 4], 2, async (n) => {
    await new Promise((r) => setTimeout(r, 50));
    return n * 10;
  });
  assert.deepEqual(out, [10, 20, 30, 40]);
  assert.ok(Date.now() - t0 < 150);

  console.log('All exercises passed.');
}

main();

/**
 * Prerequisites — exercises.
 *
 * Fill the TODOs below. When all asserts pass, the file prints
 * "All exercises passed."
 *
 * Run: node 00_prerequisites/exercises.js
 */

import assert from 'node:assert/strict';

// ---------------------------------------------------------------------------
// 1. Define a `Result<T>` discriminated union.
//    - { ok: true; value: T }
//    - { ok: false; error: string }
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// 2. Implement `safeJson` that takes an `unknown` and returns
//    Result<unknown>: ok=true with parsed JSON, or ok=false with a message.
// ---------------------------------------------------------------------------
function safeJson(raw) {
  // TODO
  return { ok: false, error: 'not implemented' };
}

// ---------------------------------------------------------------------------
// 3. Implement `withTimeout(promise, ms)` — resolves with the original value
//    if the promise resolves first; rejects with Error("timeout") otherwise.
// ---------------------------------------------------------------------------
async function withTimeout(promise, ms) {
  // TODO
  throw new Error('not implemented');
}

// ---------------------------------------------------------------------------
// 4. Implement `bounded(items, concurrency, fn)` — like Promise.all but only
//    runs `concurrency` tasks at once. Preserves output order.
// ---------------------------------------------------------------------------
async function bounded(items, concurrency, fn) {
  // TODO
  return [];
}

// --- tests below — don't edit ---

async function main() {
  // 1 + 2
  assert.deepEqual(safeJson('{"a":1}'), { ok: true, value: { a: 1 } });
  const fail = safeJson('not json');
  assert.equal(fail.ok, false);
  assert.equal(safeJson(42).ok, false);

  // 3
  const fast = await withTimeout(Promise.resolve('hi'), 100);
  assert.equal(fast, 'hi');
  await assert.rejects(
    withTimeout(new Promise((r) => setTimeout(() => r('late'), 200)), 50),
    /timeout/
  );

  // 4
  const t0 = Date.now();
  const out = await bounded([1, 2, 3, 4], 2, async (n) => {
    await new Promise((r) => setTimeout(r, 50));
    return n * 10;
  });
  const elapsed = Date.now() - t0;
  assert.deepEqual(out, [10, 20, 30, 40]);
  // 4 items, concurrency 2, 50ms each => ~100ms, well under 150ms (which would mean serial+).
  assert.ok(elapsed < 150, `bounded too slow (${elapsed}ms) — likely serial`);

  console.log('All exercises passed.');
}

main();

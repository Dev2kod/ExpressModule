/**
 * Prerequisites — exercises.
 *
 * Fill the TODOs below. When all asserts pass, the file prints
 * "All exercises passed."
 *
 * Run: npx tsx 00_prerequisites/exercises.ts
 */

import assert from 'node:assert/strict';

// ---------------------------------------------------------------------------
// 1. Define a `Result<T>` discriminated union.
//    - { ok: true; value: T }
//    - { ok: false; error: string }
// ---------------------------------------------------------------------------
// TODO: replace this `any` with a real union type.
type Result<T> = any;

// ---------------------------------------------------------------------------
// 2. Implement `safeJson` that takes an `unknown` and returns
//    Result<unknown>: ok=true with parsed JSON, or ok=false with a message.
// ---------------------------------------------------------------------------
function safeJson(raw: unknown): Result<unknown> {
  // TODO
  return { ok: false, error: 'not implemented' };
}

// ---------------------------------------------------------------------------
// 3. Implement `withTimeout(promise, ms)` — resolves with the original value
//    if the promise resolves first; rejects with Error("timeout") otherwise.
// ---------------------------------------------------------------------------
async function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  // TODO
  throw new Error('not implemented');
}

// ---------------------------------------------------------------------------
// 4. Implement `bounded(items, concurrency, fn)` — like Promise.all but only
//    runs `concurrency` tasks at once. Preserves output order.
// ---------------------------------------------------------------------------
async function bounded<T, U>(
  items: T[],
  concurrency: number,
  fn: (x: T) => Promise<U>
): Promise<U[]> {
  // TODO
  return [];
}

// --- tests below — don't edit ---

async function main(): Promise<void> {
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

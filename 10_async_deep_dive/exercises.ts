/**
 * Async — exercises.
 *
 * Implement bounded concurrency + a streamed CSV builder.
 *
 * Run: npx tsx 10_async_deep_dive/exercises.ts
 */

import assert from 'node:assert/strict';

// ---------------------------------------------------------------------------
// 1. boundedMap(items, n, fn): run at most `n` fn() calls in flight, preserve order.
// ---------------------------------------------------------------------------
async function boundedMap<T, U>(
  _items: T[],
  _n: number,
  _fn: (x: T) => Promise<U>,
): Promise<U[]> {
  // TODO
  return [];
}

// ---------------------------------------------------------------------------
// 2. csvOf<T>(rows: AsyncIterable<T>, columns: (keyof T)[]): AsyncGenerator<string>
//    Yields header line, then one CSV line per row. NO buffering all rows.
// ---------------------------------------------------------------------------
async function* csvOf<T extends Record<string, unknown>>(
  _rows: AsyncIterable<T>,
  _columns: (keyof T)[],
): AsyncGenerator<string> {
  // TODO
}

// --- tests below — don't edit ---

async function main(): Promise<void> {
  // bounded test
  const t0 = Date.now();
  const out = await boundedMap([1, 2, 3, 4, 5, 6], 3, async (n) => {
    await new Promise((r) => setTimeout(r, 50));
    return n * 10;
  });
  assert.deepEqual(out, [10, 20, 30, 40, 50, 60]);
  assert.ok(Date.now() - t0 < 200, 'bounded(3) of 6@50ms should be ~100ms');

  // csv test
  async function* rows(): AsyncGenerator<{ a: number; b: string }> {
    yield { a: 1, b: 'x' };
    yield { a: 2, b: 'y' };
  }
  const lines: string[] = [];
  for await (const line of csvOf(rows(), ['a', 'b'])) lines.push(line);
  assert.deepEqual(lines, ['a,b', '1,x', '2,y']);

  console.log('All exercises passed.');
}

main();

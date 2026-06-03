/**
 * Async — solutions.
 *
 * Run: npx tsx 10_async_deep_dive/solutions.ts
 */

import assert from 'node:assert/strict';

async function boundedMap<T, U>(
  items: T[],
  n: number,
  fn: (x: T) => Promise<U>,
): Promise<U[]> {
  const out: U[] = new Array(items.length);
  let next = 0;
  async function worker(): Promise<void> {
    while (true) {
      const i = next++;
      if (i >= items.length) return;
      out[i] = await fn(items[i]!);
    }
  }
  await Promise.all(Array.from({ length: Math.max(1, n) }, worker));
  return out;
}

async function* csvOf<T extends Record<string, unknown>>(
  rows: AsyncIterable<T>,
  columns: (keyof T)[],
): AsyncGenerator<string> {
  yield columns.map(String).join(',');
  for await (const row of rows) {
    yield columns.map((c) => String(row[c])).join(',');
  }
}

async function main(): Promise<void> {
  const t0 = Date.now();
  const out = await boundedMap([1, 2, 3, 4, 5, 6], 3, async (n) => {
    await new Promise((r) => setTimeout(r, 50));
    return n * 10;
  });
  assert.deepEqual(out, [10, 20, 30, 40, 50, 60]);
  assert.ok(Date.now() - t0 < 200);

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

/**
 * Prerequisites — solutions.
 *
 * Run: npx tsx 00_prerequisites/solutions.ts
 */

import assert from 'node:assert/strict';

type Result<T> = { ok: true; value: T } | { ok: false; error: string };

function safeJson(raw: unknown): Result<unknown> {
  if (typeof raw !== 'string') return { ok: false, error: 'expected string' };
  try {
    return { ok: true, value: JSON.parse(raw) };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}

async function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  let timer: NodeJS.Timeout | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error('timeout')), ms);
  });
  try {
    return await Promise.race([promise, timeout]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function bounded<T, U>(
  items: T[],
  concurrency: number,
  fn: (x: T) => Promise<U>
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
  const workers = Array.from({ length: Math.max(1, concurrency) }, worker);
  await Promise.all(workers);
  return out;
}

async function main(): Promise<void> {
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

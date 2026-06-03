/**
 * Promise concurrency patterns.
 *
 * - Promise.all       -> all fulfill OR first reject (rejects fast)
 * - Promise.allSettled-> never rejects; per-result {status, value|reason}
 * - Promise.race      -> first to settle (fulfill OR reject)
 * - Promise.any       -> first to fulfill; rejects only if all reject
 * - bounded(n)        -> only n in flight at once
 *
 * Run: npx tsx 10_async_deep_dive/promises_concurrency.ts
 */

async function fetchSlow(id: number, ms: number, fail = false): Promise<string> {
  await new Promise((r) => setTimeout(r, ms));
  if (fail) throw new Error(`item ${id} failed`);
  return `item ${id} (${ms}ms)`;
}

async function demoAll(): Promise<void> {
  const t = Date.now();
  const all = await Promise.all([fetchSlow(1, 50), fetchSlow(2, 80), fetchSlow(3, 30)]);
  console.log('all:', all, `(${Date.now() - t}ms — expect ~80)`);
}

async function demoAllSettled(): Promise<void> {
  const settled = await Promise.allSettled([
    fetchSlow(1, 30),
    fetchSlow(2, 50, true),
    fetchSlow(3, 70),
  ]);
  console.log('allSettled:');
  for (const r of settled) console.log(' ', r);
}

async function bounded<T, U>(items: T[], n: number, fn: (x: T) => Promise<U>): Promise<U[]> {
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

async function demoBounded(): Promise<void> {
  const t = Date.now();
  const out = await bounded([1, 2, 3, 4, 5, 6], 3, (id) => fetchSlow(id, 50));
  console.log('bounded(3):', out.length, `items in ${Date.now() - t}ms (expect ~100)`);
}

await demoAll();
await demoAllSettled();
await demoBounded();

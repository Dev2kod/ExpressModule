/**
 * Async iterators — paginate without loading every page into memory.
 *
 * `for await (const page of fetchPages())` consumes one page at a time.
 * The generator pauses between pages — perfect for backpressure.
 *
 * Run: npx tsx 10_async_deep_dive/async_iterators.ts
 */

async function* fetchPages(): AsyncGenerator<number[]> {
  for (let page = 1; page <= 5; page++) {
    await new Promise((r) => setTimeout(r, 20));
    yield Array.from({ length: 3 }, (_, i) => (page - 1) * 3 + i + 1);
  }
}

let total = 0;
for await (const page of fetchPages()) {
  console.log('page:', page);
  total += page.length;
}
console.log('total items:', total);

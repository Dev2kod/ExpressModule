/**
 * Async / await — every Express handler that touches a database, the network,
 * or the filesystem returns a Promise. Master this before chapter 01.
 *
 * Run: npx tsx 00_prerequisites/async_await.ts
 */

// 1. A Promise is a value-that-will-arrive
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// 2. await unwraps it — must be inside an async function
async function greetSlowly(name: string): Promise<string> {
  await delay(50);
  return `Hello, ${name}`;
}

// 3. Sequential vs parallel — sequential is almost always wrong if the tasks are independent
async function sequential(): Promise<void> {
  const a = await greetSlowly('A');
  const b = await greetSlowly('B');
  console.log('sequential:', a, '+', b);
}

async function parallel(): Promise<void> {
  const [a, b] = await Promise.all([greetSlowly('A'), greetSlowly('B')]);
  console.log('parallel:', a, '+', b);
}

// 4. Promise.all rejects fast — one failure aborts the others
// Promise.allSettled never rejects — gives you {status, value|reason} per result
async function partialFailures(): Promise<void> {
  const results = await Promise.allSettled([
    greetSlowly('ok'),
    Promise.reject(new Error('boom')),
    greetSlowly('also ok'),
  ]);
  for (const r of results) {
    if (r.status === 'fulfilled') console.log('  ok:', r.value);
    else console.log('  fail:', (r.reason as Error).message);
  }
}

// 5. Errors propagate through awaits — try/catch is your only escape hatch
async function withErrors(): Promise<void> {
  try {
    await Promise.reject(new Error('async boom'));
  } catch (e) {
    console.log('caught:', (e as Error).message);
  }
}

// 6. The wrong reason to be async: CPU work
// async/await is for I/O. A while-loop that hogs the event loop blocks every other request.
// If you're doing image processing, hashing, or big JSON parsing — use worker_threads (ch 10).

async function main(): Promise<void> {
  const t0 = Date.now();
  await sequential();
  console.log('  sequential elapsed:', Date.now() - t0, 'ms (~100)');

  const t1 = Date.now();
  await parallel();
  console.log('  parallel elapsed:', Date.now() - t1, 'ms (~50)');

  await partialFailures();
  await withErrors();
  console.log('async_await done.');
}

main();

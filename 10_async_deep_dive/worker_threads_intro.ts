/**
 * worker_threads — when async/await isn't enough.
 *
 * If you're doing heavy CPU work (image processing, hashing, JSON for a 50MB
 * payload), the event loop is blocked. async/await doesn't help — there's no
 * I/O to wait on. Offload to a separate thread.
 *
 * This file uses a self-spawning trick: the same file becomes the worker when
 * `workerData` is set.
 *
 * Run: npx tsx 10_async_deep_dive/worker_threads_intro.ts
 */

import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);

function fib(n: number): number {
  return n < 2 ? n : fib(n - 1) + fib(n - 2);
}

if (isMainThread) {
  const t0 = Date.now();
  const result = await new Promise<number>((resolve, reject) => {
    const w = new Worker(__filename, { workerData: { n: 35 }, execArgv: ['--import', 'tsx'] });
    w.on('message', resolve);
    w.on('error', reject);
    w.on('exit', (code) => {
      if (code !== 0) reject(new Error(`worker exit ${code}`));
    });
  });
  console.log('fib(35) =', result, `(${Date.now() - t0}ms — main thread free during this)`);
} else {
  parentPort?.postMessage(fib(workerData.n));
}

/**
 * Event loop ordering: microtasks vs macrotasks.
 *
 * Microtasks run BEFORE the next macrotask. So `Promise.then` callbacks and
 * `process.nextTick` callbacks always beat `setTimeout(0)` and `setImmediate`.
 *
 * Run: npx tsx 10_async_deep_dive/event_loop.ts
 */

console.log('1: sync');

setTimeout(() => console.log('5: setTimeout(0)'), 0);
setImmediate(() => console.log('6: setImmediate'));

Promise.resolve().then(() => console.log('3: promise.then (microtask)'));
queueMicrotask(() => console.log('4: queueMicrotask (microtask)'));

process.nextTick(() => console.log('2: process.nextTick (runs first)'));

console.log('1.5: sync after the schedules');

// Expected order:
//   1, 1.5  -> sync code
//   2       -> nextTick (special microtask, runs before queueMicrotask/then in Node)
//   3, 4    -> microtasks
//   5 or 6  -> macrotasks; the order between setTimeout(0) and setImmediate can flip.

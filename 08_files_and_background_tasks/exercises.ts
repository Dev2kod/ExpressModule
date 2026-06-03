/**
 * Files + background tasks — exercises.
 *
 * Build an upload endpoint that enqueues a "scan" job on an in-process queue,
 * then assert that the job actually ran.
 *
 * Run: npx tsx 08_files_and_background_tasks/exercises.ts
 */

import assert from 'node:assert/strict';
import express from 'express';
import request from 'supertest';
import { EventEmitter } from 'node:events';

const queue = new EventEmitter();
const ran: Array<{ path: string }> = [];

// ---------------------------------------------------------------------------
// 1. Wire a worker: queue.on('scan', async (job) => { ran.push(job) }).
// ---------------------------------------------------------------------------
// TODO

// ---------------------------------------------------------------------------
// 2. Enqueue helper: setImmediate(() => queue.emit('scan', { path })).
// ---------------------------------------------------------------------------
function enqueueScan(_path: string): void {
  // TODO
}

// ---------------------------------------------------------------------------
// 3. POST /scan { path } — enqueue + return 202 { accepted: true }.
//    GET /__ran          — return the `ran` array (for testing).
// ---------------------------------------------------------------------------
const app = express();
app.use(express.json());
// TODO

// --- tests below — don't edit ---

async function main(): Promise<void> {
  let r = await request(app).post('/scan').send({ path: '/tmp/a' });
  assert.equal(r.status, 202);
  r = await request(app).post('/scan').send({ path: '/tmp/b' });
  assert.equal(r.status, 202);

  // Let setImmediate fire.
  await new Promise((r) => setTimeout(r, 50));

  r = await request(app).get('/__ran');
  assert.equal(r.body.length, 2);
  assert.deepEqual(
    r.body.map((j: { path: string }) => j.path).sort(),
    ['/tmp/a', '/tmp/b'],
  );

  console.log('All exercises passed.');
}

main();

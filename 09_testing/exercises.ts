/**
 * Testing — exercises.
 *
 * Note: this exercise is unusual — it uses node:assert (not vitest) to keep
 * the runnable-file pattern. After this, switch to vitest for real test files.
 *
 * Build a small /counter app, then write 3 tests that prove:
 *   1. GET /counter starts at 0
 *   2. POST /counter increments
 *   3. The clock dep controls the timestamp in the response
 *
 * Run: npx tsx 09_testing/exercises.ts
 */

import assert from 'node:assert/strict';
import express from 'express';
import request from 'supertest';

type Deps = { clock: () => Date };

// ---------------------------------------------------------------------------
// 1. Implement createApp(deps):
//      GET  /counter  -> { value: <n>, at: <iso> }
//      POST /counter  -> { value: <n+1>, at: <iso> }  (201)
// ---------------------------------------------------------------------------
function createApp(_deps: Deps): express.Express {
  const app = express();
  app.use(express.json());
  // TODO
  return app;
}

// --- tests below — don't edit ---

async function main(): Promise<void> {
  const fixed = new Date('2026-05-26T10:00:00.000Z');
  const app = createApp({ clock: () => fixed });

  let r = await request(app).get('/counter');
  assert.equal(r.status, 200);
  assert.equal(r.body.value, 0);
  assert.equal(r.body.at, '2026-05-26T10:00:00.000Z');

  r = await request(app).post('/counter');
  assert.equal(r.status, 201);
  assert.equal(r.body.value, 1);

  r = await request(app).post('/counter');
  assert.equal(r.body.value, 2);

  r = await request(app).get('/counter');
  assert.equal(r.body.value, 2);

  console.log('All exercises passed.');
}

main();

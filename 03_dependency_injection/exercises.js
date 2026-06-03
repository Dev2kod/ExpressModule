/**
 * Dependency injection — exercises.
 *
 * Build a /tasks API using the factory pattern. Tests pass a fake clock and
 * a fake repo to assert behaviour.
 *
 * Run: node 03_dependency_injection/exercises.js
 */

import assert from 'node:assert/strict';
import express from 'express';
import request from 'supertest';

// ---------------------------------------------------------------------------
// 1. Define `Deps` with:
//      clock: () => Date
//      repo:  { list(): Task[]; add(title: string): Task }
//    where Task = { id: number; title: string; createdAt: string }
// ---------------------------------------------------------------------------
// TODO

// ---------------------------------------------------------------------------
// 2. Implement an in-memory repo factory.
//    Each new task gets the NEXT id and the CURRENT clock() time.
// ---------------------------------------------------------------------------
function makeRepo(_clock) {
  // TODO
}

// ---------------------------------------------------------------------------
// 3. Implement createApp(deps) with:
//      GET /tasks   -> 200 list
//      POST /tasks  -> 201 task; 422 if title is empty
// ---------------------------------------------------------------------------
function createApp(_deps) {
  const app = express();
  app.use(express.json());
  // TODO
  return app;
}

// --- tests below — don't edit ---

async function main() {
  const clock = () => new Date('2026-05-26T10:00:00.000Z');
  const repo = makeRepo(clock);
  const app = createApp({ clock, repo });

  let r = await request(app).get('/tasks');
  assert.equal(r.status, 200);
  assert.deepEqual(r.body, []);

  r = await request(app).post('/tasks').send({ title: 'write tests' });
  assert.equal(r.status, 201);
  assert.equal(r.body.id, 1);
  assert.equal(r.body.title, 'write tests');
  assert.equal(r.body.createdAt, '2026-05-26T10:00:00.000Z');

  r = await request(app).post('/tasks').send({ title: '' });
  assert.equal(r.status, 422);

  r = await request(app).get('/tasks');
  assert.equal(r.body.length, 1);

  console.log('All exercises passed.');
}

main();

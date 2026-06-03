/**
 * Testing — solutions.
 *
 * Run: npx tsx 09_testing/solutions.ts
 */

import assert from 'node:assert/strict';
import express from 'express';
import request from 'supertest';

type Deps = { clock: () => Date };

function createApp(deps: Deps): express.Express {
  let value = 0;
  const app = express();
  app.use(express.json());
  app.get('/counter', (_req, res) => res.json({ value, at: deps.clock().toISOString() }));
  app.post('/counter', (_req, res) =>
    res.status(201).json({ value: ++value, at: deps.clock().toISOString() }),
  );
  return app;
}

async function main(): Promise<void> {
  const fixed = new Date('2026-05-26T10:00:00.000Z');
  const app = createApp({ clock: () => fixed });

  let r = await request(app).get('/counter');
  assert.equal(r.body.value, 0);
  assert.equal(r.body.at, '2026-05-26T10:00:00.000Z');
  r = await request(app).post('/counter');
  assert.equal(r.body.value, 1);
  r = await request(app).post('/counter');
  assert.equal(r.body.value, 2);
  console.log('All exercises passed.');
}

main();

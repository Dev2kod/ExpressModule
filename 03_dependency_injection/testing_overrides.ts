/**
 * Swap real deps for fakes in tests — no mocking library required.
 *
 * The factory pattern earns its keep here: pass a fake `clock` and a fake `db`,
 * assert on what the handler returns.
 *
 * Run: npx tsx 03_dependency_injection/testing_overrides.ts
 */

import assert from 'node:assert/strict';
import express from 'express';
import request from 'supertest';

type Deps = {
  clock: () => Date;
  db: { read: () => string };
};

function createApp(deps: Deps): express.Express {
  const app = express();
  app.get('/snapshot', (_req, res) => {
    res.json({ at: deps.clock().toISOString(), data: deps.db.read() });
  });
  return app;
}

async function main(): Promise<void> {
  // Fixed clock, fake DB.
  const app = createApp({
    clock: () => new Date('2026-01-01T00:00:00.000Z'),
    db: { read: () => 'fake row' },
  });

  const r = await request(app).get('/snapshot');
  assert.equal(r.status, 200);
  assert.equal(r.body.at, '2026-01-01T00:00:00.000Z');
  assert.equal(r.body.data, 'fake row');
  console.log('overrides ok.');
}

main();

/**
 * Routing & structure — exercises.
 *
 * Build a modular /animals API with TWO routers mounted under /api/v1.
 *
 * Run: npx tsx 02_routing_and_structure/exercises.ts
 */

import assert from 'node:assert/strict';
import express, { Router, type Request, type Response } from 'express';
import request from 'supertest';

// ---------------------------------------------------------------------------
// 1. Build a `mammalsRouter` with:
//      GET / -> [{name:'cat'},{name:'dog'}]
//      GET /:name -> { name } or 404
// ---------------------------------------------------------------------------
const mammalsRouter = Router();
// TODO

// ---------------------------------------------------------------------------
// 2. Build a `birdsRouter` with:
//      GET / -> [{name:'sparrow'},{name:'hawk'}]
//      POST / -> push body.name and return 201 { name }
// ---------------------------------------------------------------------------
const birdsRouter = Router();
// TODO

// ---------------------------------------------------------------------------
// 3. Build createApp() that mounts both under /api/v1/mammals and /api/v1/birds,
//    plus GET /health -> { status:'ok' }.
// ---------------------------------------------------------------------------
function createApp(): express.Express {
  const app = express();
  app.use(express.json());
  // TODO
  return app;
}

// --- tests below — don't edit ---

async function main(): Promise<void> {
  const app = createApp();

  let r = await request(app).get('/health');
  assert.equal(r.status, 200);
  assert.equal(r.body.status, 'ok');

  r = await request(app).get('/api/v1/mammals');
  assert.equal(r.status, 200);
  assert.equal(r.body.length, 2);

  r = await request(app).get('/api/v1/mammals/cat');
  assert.equal(r.status, 200);
  assert.equal(r.body.name, 'cat');

  r = await request(app).get('/api/v1/mammals/dragon');
  assert.equal(r.status, 404);

  r = await request(app).get('/api/v1/birds');
  assert.equal(r.body.length, 2);

  r = await request(app).post('/api/v1/birds').send({ name: 'eagle' });
  assert.equal(r.status, 201);
  assert.equal(r.body.name, 'eagle');

  r = await request(app).get('/api/v1/birds');
  assert.equal(r.body.length, 3);

  console.log('All exercises passed.');
}

main();

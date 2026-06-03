/**
 * Routing & structure — solutions.
 *
 * Run: node 02_routing_and_structure/solutions.js
 */

import assert from 'node:assert/strict';
import express, { Router } from 'express';
import request from 'supertest';

const mammals = [{ name: 'cat' }, { name: 'dog' }];
const mammalsRouter = Router();
mammalsRouter.get('/', (_req, res) => res.json(mammals));
mammalsRouter.get('/:name', (req, res) => {
  const m = mammals.find((x) => x.name === req.params.name);
  if (!m) return res.status(404).json({ error: 'not found' });
  res.json(m);
});

const birds = [{ name: 'sparrow' }, { name: 'hawk' }];
const birdsRouter = Router();
birdsRouter.get('/', (_req, res) => res.json(birds));
birdsRouter.post('/', (req, res) => {
  const name = String(req.body?.name ?? '');
  if (!name) return res.status(422).json({ error: 'name required' });
  birds.push({ name });
  res.status(201).json({ name });
});

function createApp() {
  const app = express();
  app.use(express.json());
  app.get('/health', (_req, res) => res.json({ status: 'ok' }));
  const v1 = Router();
  v1.use('/mammals', mammalsRouter);
  v1.use('/birds', birdsRouter);
  app.use('/api/v1', v1);
  return app;
}

async function main() {
  const app = createApp();
  let r = await request(app).get('/health');
  assert.equal(r.body.status, 'ok');
  r = await request(app).get('/api/v1/mammals/cat');
  assert.equal(r.body.name, 'cat');
  r = await request(app).get('/api/v1/mammals/dragon');
  assert.equal(r.status, 404);
  r = await request(app).post('/api/v1/birds').send({ name: 'eagle' });
  assert.equal(r.status, 201);
  console.log('All exercises passed.');
}

main();

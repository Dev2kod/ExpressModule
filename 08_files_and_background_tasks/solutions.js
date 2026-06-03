/**
 * Files + background tasks — solutions.
 *
 * Run: node 08_files_and_background_tasks/solutions.js
 */

import assert from 'node:assert/strict';
import express from 'express';
import request from 'supertest';
import { EventEmitter } from 'node:events';

const queue = new EventEmitter();
const ran = [];

queue.on('scan', async (job) => {
  ran.push(job);
});

function enqueueScan(path) {
  setImmediate(() => queue.emit('scan', { path }));
}

const app = express();
app.use(express.json());

app.post('/scan', (req, res) => {
  const path = String(req.body?.path ?? '');
  if (!path) return res.status(422).json({ error: { code: 'path_required' } });
  enqueueScan(path);
  res.status(202).json({ accepted: true });
});

app.get('/__ran', (_req, res) => res.json(ran));

async function main() {
  await request(app).post('/scan').send({ path: '/tmp/a' });
  await request(app).post('/scan').send({ path: '/tmp/b' });
  await new Promise((r) => setTimeout(r, 50));
  const r = await request(app).get('/__ran');
  assert.equal(r.body.length, 2);
  console.log('All exercises passed.');
}

main();

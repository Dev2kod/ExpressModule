/**
 * Advanced — solutions.
 *
 * Run: node 12_advanced_topics/solutions.js
 */

import assert from 'node:assert/strict';
import express from 'express';
import request from 'supertest';

const cache = new Map();
function cacheGet(key) {
  const e = cache.get(key);
  if (!e) return null;
  if (Date.now() > e.expiresAt) {
    cache.delete(key);
    return null;
  }
  return e.value;
}
function cacheSet(key, value, ttlMs) {
  cache.set(key, { value, expiresAt: Date.now() + ttlMs });
}

let originHits = 0;
async function fetchOrigin(id) {
  originHits++;
  await new Promise((r) => setTimeout(r, 5));
  return { id, value: `origin-${id}-${originHits}` };
}

const app = express();

app.get('/cached/:id', async (req, res) => {
  const key = `cached:${req.params.id}`;
  const hit = cacheGet(key);
  if (hit) return res.json({ from: 'cache', data: JSON.parse(hit) });
  const data = await fetchOrigin(Number(req.params.id));
  cacheSet(key, JSON.stringify(data), 200);
  res.json({ from: 'origin', data });
});

app.delete('/cached/:id', (req, res) => {
  cache.delete(`cached:${req.params.id}`);
  res.status(204).end();
});

async function main() {
  originHits = 0;
  cache.clear();
  let r = await request(app).get('/cached/1');
  assert.equal(r.body.from, 'origin');
  r = await request(app).get('/cached/1');
  assert.equal(r.body.from, 'cache');
  await request(app).delete('/cached/1');
  r = await request(app).get('/cached/1');
  assert.equal(r.body.from, 'origin');
  console.log('All exercises passed.');
}

main();

/**
 * Advanced — exercises.
 *
 * Build a cache-aside endpoint that hits Redis on cache miss, in-memory map
 * here so the test runs without a Redis dependency.
 *
 * Run: npx tsx 12_advanced_topics/exercises.ts
 */

import assert from 'node:assert/strict';
import express from 'express';
import request from 'supertest';

// Fake "redis" — Map with TTL semantics for the test.
type CacheEntry = { value: string; expiresAt: number };
const cache = new Map<string, CacheEntry>();
function cacheGet(key: string): string | null {
  const e = cache.get(key);
  if (!e) return null;
  if (Date.now() > e.expiresAt) {
    cache.delete(key);
    return null;
  }
  return e.value;
}
function cacheSet(key: string, value: string, ttlMs: number): void {
  cache.set(key, { value, expiresAt: Date.now() + ttlMs });
}

let originHits = 0;
async function fetchOrigin(id: number): Promise<{ id: number; value: string }> {
  originHits++;
  await new Promise((r) => setTimeout(r, 5));
  return { id, value: `origin-${id}-${originHits}` };
}

const app = express();

// ---------------------------------------------------------------------------
// 1. GET /cached/:id — cache-aside read.
//    - On HIT: return { from: 'cache', data }
//    - On MISS: fetchOrigin, store with 200ms TTL, return { from: 'origin', data }
// ---------------------------------------------------------------------------
// TODO

// ---------------------------------------------------------------------------
// 2. DELETE /cached/:id — bust the cache. 204.
// ---------------------------------------------------------------------------
// TODO

// --- tests below — don't edit ---

async function main(): Promise<void> {
  originHits = 0;
  cache.clear();

  let r = await request(app).get('/cached/1');
  assert.equal(r.status, 200);
  assert.equal(r.body.from, 'origin');
  const first = r.body.data;

  r = await request(app).get('/cached/1');
  assert.equal(r.body.from, 'cache');
  assert.deepEqual(r.body.data, first);
  assert.equal(originHits, 1, 'second GET should hit cache');

  r = await request(app).delete('/cached/1');
  assert.equal(r.status, 204);

  r = await request(app).get('/cached/1');
  assert.equal(r.body.from, 'origin');
  assert.equal(originHits, 2);

  console.log('All exercises passed.');
}

main();

/**
 * Cache-aside with Redis (ioredis).
 *
 *   1. read from cache; if hit, return.
 *   2. otherwise read source, write to cache with TTL, return.
 *
 * Invalidation: bust the key on write paths. Common patterns: by-id keys,
 * tag-based invalidation, or just "let it expire."
 *
 * Run: npx tsx 12_advanced_topics/caching_redis.ts
 */

import 'dotenv/config';
import express from 'express';
import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL ?? 'redis://localhost:6379');

async function fetchSlow(id: number): Promise<{ id: number; payload: string; computedAt: string }> {
  await new Promise((r) => setTimeout(r, 200));
  return { id, payload: `slow data ${id}`, computedAt: new Date().toISOString() };
}

const app = express();

app.get('/cached/:id', async (req, res) => {
  const id = Number(req.params.id);
  const key = `cached:${id}`;
  const hit = await redis.get(key);
  if (hit) return res.json({ from: 'cache', data: JSON.parse(hit) });

  const data = await fetchSlow(id);
  await redis.set(key, JSON.stringify(data), 'EX', 30); // 30s TTL
  res.json({ from: 'origin', data });
});

app.delete('/cached/:id', async (req, res) => {
  await redis.del(`cached:${req.params.id}`);
  res.status(204).end();
});

app.listen(3000, () => console.log('http://localhost:3000'));

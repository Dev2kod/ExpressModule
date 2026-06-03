/**
 * Rate limit backed by Redis — works across multiple Node instances.
 *
 * Run: node 12_advanced_topics/rate_limit_redis.js
 */

import 'dotenv/config';
import express from 'express';
import rateLimit from 'express-rate-limit';
import { RedisStore } from 'rate-limit-redis';
import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL ?? 'redis://localhost:6379');

const loginLimiter = rateLimit({
  store: new RedisStore({
    sendCommand: (...args) => redis.call(...args),
  }),
  windowMs: 60_000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: { code: 'rate_limited' } },
});

const app = express();
app.use(express.json());

app.post('/login', loginLimiter, (_req, res) => res.json({ ok: true }));

app.listen(3000, () => console.log('http://localhost:3000'));

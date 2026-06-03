/**
 * Rate limiting — defend against brute-force and accidental floods.
 *
 * `express-rate-limit` ships with an in-memory store, which is fine for a
 * single instance. For multiple instances (or autoscaling), back it with Redis
 * via `rate-limit-redis` so the limit is shared. (Chapter 12 covers that.)
 *
 * Run: npx tsx 07_middleware_and_cors/rate_limit.ts
 * Try:
 *   for ($i=1; $i -le 8; $i++) { curl -s -o NUL -w "%{http_code}`n" http://localhost:3000/login }
 *   # first 5 -> 200, then 429.
 */

import express from 'express';
import rateLimit from 'express-rate-limit';

const app = express();

const loginLimiter = rateLimit({
  windowMs: 60_000, // 1 minute
  limit: 5,
  standardHeaders: 'draft-7', // sets RateLimit-* response headers
  legacyHeaders: false,
  message: { error: { code: 'rate_limited', message: 'Too many attempts' } },
});

app.use(express.json());
app.post('/login', loginLimiter, (_req, res) => res.json({ ok: true }));
app.get('/login', loginLimiter, (_req, res) => res.json({ ok: true })); // for the demo

app.listen(3000, () => console.log('http://localhost:3000'));

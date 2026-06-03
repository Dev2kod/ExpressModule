/**
 * CORS — let browsers from approved origins call your API.
 *
 * In dev, an allow-list of one or two origins. In production, your real
 * front-end origins, never `*` if you also send credentials.
 *
 * Run: npx tsx 07_middleware_and_cors/cors_setup.ts
 * Try (from a browser console on http://localhost:5173):
 *   await fetch('http://localhost:3000/items', { credentials: 'include' })
 */

import express from 'express';
import cors from 'cors';

const ALLOWED = ['http://localhost:5173', 'http://localhost:4173'];

const app = express();

app.use(
  cors({
    origin: (origin, cb) => {
      // origin is undefined for same-origin requests / non-browser callers
      if (!origin || ALLOWED.includes(origin)) return cb(null, true);
      cb(new Error(`origin not allowed: ${origin}`));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    allowedHeaders: ['content-type', 'authorization', 'x-request-id'],
  }),
);

app.use(express.json());

app.get('/items', (_req, res) => res.json([{ id: 1 }]));

app.listen(3000, () => console.log('http://localhost:3000'));

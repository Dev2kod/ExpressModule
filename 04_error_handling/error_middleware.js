/**
 * Error middleware — Express recognizes the 4-arg signature.
 *
 *   app.use((err, req, res, next) => { ... });
 *
 * Place it LAST in the stack — after all routes and other middleware.
 *
 * Run: node 04_error_handling/error_middleware.js
 * Try:
 *   curl http://localhost:3000/ok
 *   curl http://localhost:3000/boom
 */

import express from 'express';

const app = express();
app.use(express.json());

app.get('/ok', (_req, res) => res.json({ status: 'ok' }));

app.get('/boom', (_req, _res, next) => {
  // Sync throw is fine for Express 4 — it catches it.
  throw new Error('something went wrong');
});

// THE error middleware — must have FOUR parameters even if you don't use them all.
app.use((err, _req, res, _next) => {
  console.error('[err]', err);
  res.status(500).json({ error: { code: 'internal', message: 'Internal Server Error' } });
});

app.listen(3000, () => console.log('http://localhost:3000'));

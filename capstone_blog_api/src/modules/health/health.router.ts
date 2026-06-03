/**
 * GET /health — M1 smoke test endpoint. Always returns 200.
 */

import { Router } from 'express';

const r = Router();

r.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

export default r;

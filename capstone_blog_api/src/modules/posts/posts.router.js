// TODO(milestone 3): wire CRUD endpoints, mount in app.ts.

import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';

const r = Router();

r.get('/', async (_req, _res, _next) => {
  // TODO(milestone 3)
});

r.get('/:id', async (_req, _res, _next) => {
  // TODO(milestone 3)
});

r.post('/', requireAuth, async (_req, _res, _next) => {
  // TODO(milestone 3)
});

r.patch('/:id', requireAuth, async (_req, _res, _next) => {
  // TODO(milestone 3)
});

r.delete('/:id', requireAuth, async (_req, _res, _next) => {
  // TODO(milestone 3)
});

export default r;

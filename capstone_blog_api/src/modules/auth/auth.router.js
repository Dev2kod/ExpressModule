/**
 * Auth router — register, login, me.
 *
 * TODO(milestone 2): wire these handlers and mount in app.ts.
 */

import { Router } from 'express';
import { Credentials } from './auth.schemas.js';
import { registerUser, loginUser, getUserById } from './auth.service.js';
import { requireAuth } from '../../middleware/auth.js';

const r = Router();

r.post('/register', async (_req, _res, _next) => {
  // TODO(milestone 2): parse body with Credentials, call registerUser, 201
});

r.post('/login', async (_req, _res, _next) => {
  // TODO(milestone 2): parse body, call loginUser, return { token }
});

r.get('/me', requireAuth, async (_req, _res, _next) => {
  // TODO(milestone 2): return await getUserById(req.user!.id)
});

export default r;

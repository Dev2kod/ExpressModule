/**
 * /users router — owns one resource, exports a default Router.
 */

import { Router } from 'express';

const users = [{ id: 1, email: 'a@b.com' }];

const r = Router();

r.get('/', (_req, res) => {
  res.json(users);
});

r.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const u = users.find((x) => x.id === id);
  if (!u) return res.status(404).json({ error: 'not found' });
  res.json(u);
});

export default r;

/**
 * /items router — owns one resource, exports a default Router.
 */

import { Router } from 'express';

const items = [
  { id: 1, name: 'apple' },
  { id: 2, name: 'banana' },
];

const r = Router();

r.get('/', (_req, res) => {
  res.json(items);
});

r.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const item = items.find((x) => x.id === id);
  if (!item) return res.status(404).json({ error: 'not found' });
  res.json(item);
});

export default r;

/**
 * /items router — owns one resource, exports a default Router.
 */

import { Router, type Request, type Response } from 'express';

type Item = { id: number; name: string };
const items: Item[] = [
  { id: 1, name: 'apple' },
  { id: 2, name: 'banana' },
];

const r = Router();

r.get('/', (_req: Request, res: Response) => {
  res.json(items);
});

r.get('/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const item = items.find((x) => x.id === id);
  if (!item) return res.status(404).json({ error: 'not found' });
  res.json(item);
});

export default r;

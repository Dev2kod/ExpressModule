/**
 * /users router — owns one resource, exports a default Router.
 */

import { Router, type Request, type Response } from 'express';

type User = { id: number; email: string };
const users: User[] = [{ id: 1, email: 'a@b.com' }];

const r = Router();

r.get('/', (_req: Request, res: Response) => {
  res.json(users);
});

r.get('/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const u = users.find((x) => x.id === id);
  if (!u) return res.status(404).json({ error: 'not found' });
  res.json(u);
});

export default r;

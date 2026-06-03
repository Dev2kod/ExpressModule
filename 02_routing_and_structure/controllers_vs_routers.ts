/**
 * Routers wire URLs to handlers. Controllers are the handlers.
 *
 * Don't write 50-line arrow functions in `router.get(...)`. Name them.
 * It makes tests, error stacks, and refactors all easier.
 *
 * Run: npx tsx 02_routing_and_structure/controllers_vs_routers.ts
 */

import express, { Router, type Request, type Response } from 'express';

// --- controllers (logic) ---
type Item = { id: number; name: string };
const items: Item[] = [{ id: 1, name: 'apple' }];

function listItems(_req: Request, res: Response): void {
  res.json(items);
}

function getItem(req: Request, res: Response): void {
  const id = Number(req.params.id);
  const item = items.find((x) => x.id === id);
  if (!item) {
    res.status(404).json({ error: 'not found' });
    return;
  }
  res.json(item);
}

function createItem(req: Request, res: Response): void {
  const name = String(req.body?.name ?? '');
  if (!name) {
    res.status(422).json({ error: 'name required' });
    return;
  }
  const item: Item = { id: items.length + 1, name };
  items.push(item);
  res.status(201).json(item);
}

// --- router (wiring only) ---
const itemsRouter = Router();
itemsRouter.get('/', listItems);
itemsRouter.post('/', createItem);
itemsRouter.get('/:id', getItem);

// --- app ---
const app = express();
app.use(express.json());
app.use('/items', itemsRouter);
app.listen(3000, () => console.log('http://localhost:3000'));

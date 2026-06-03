/**
 * Routers wire URLs to handlers. Controllers are the handlers.
 *
 * Don't write 50-line arrow functions in `router.get(...)`. Name them.
 * It makes tests, error stacks, and refactors all easier.
 *
 * Run: node 02_routing_and_structure/controllers_vs_routers.js
 */

import express, { Router } from 'express';

// --- controllers (logic) ---
const items = [{ id: 1, name: 'apple' }];

function listItems(_req, res) {
  res.json(items);
}

function getItem(req, res) {
  const id = Number(req.params.id);
  const item = items.find((x) => x.id === id);
  if (!item) {
    res.status(404).json({ error: 'not found' });
    return;
  }
  res.json(item);
}

function createItem(req, res) {
  const name = String(req.body?.name ?? '');
  if (!name) {
    res.status(422).json({ error: 'name required' });
    return;
  }
  const item = { id: items.length + 1, name };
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

/**
 * Routing — verbs and path params.
 *
 * GET /items            -> list
 * POST /items           -> create
 * GET /items/:id        -> get one
 * PATCH /items/:id      -> update one
 * DELETE /items/:id     -> remove one
 *
 * Run: npx tsx 01_express_basics/routing.ts
 * Try:
 *   curl http://localhost:3000/items
 *   curl http://localhost:3000/items/1
 *   curl -X POST http://localhost:3000/items -H "content-type: application/json" -d "{\"name\":\"pen\"}"
 *   curl -X DELETE http://localhost:3000/items/1
 */

import express from 'express';

const app = express();
app.use(express.json());

type Item = { id: number; name: string };
let items: Item[] = [
  { id: 1, name: 'apple' },
  { id: 2, name: 'banana' },
];
let nextId = 3;

app.get('/items', (_req, res) => {
  res.json(items);
});

app.post('/items', (req, res) => {
  // Real validation comes in `validation.ts`. For now we trust the body.
  const item: Item = { id: nextId++, name: req.body?.name ?? 'unnamed' };
  items.push(item);
  res.status(201).json(item);
});

app.get('/items/:id', (req, res) => {
  const id = Number(req.params.id);
  const item = items.find((x) => x.id === id);
  if (!item) return res.status(404).json({ error: 'not found' });
  res.json(item);
});

app.patch('/items/:id', (req, res) => {
  const id = Number(req.params.id);
  const item = items.find((x) => x.id === id);
  if (!item) return res.status(404).json({ error: 'not found' });
  if (typeof req.body?.name === 'string') item.name = req.body.name;
  res.json(item);
});

app.delete('/items/:id', (req, res) => {
  const id = Number(req.params.id);
  const before = items.length;
  items = items.filter((x) => x.id !== id);
  if (items.length === before) return res.status(404).json({ error: 'not found' });
  res.status(204).end();
});

app.listen(3000, () => console.log('http://localhost:3000'));

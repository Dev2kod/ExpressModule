/**
 * Tags and metadata — give your routes names you can later turn into docs.
 *
 * Two approaches:
 *   (a) JSDoc above the handler — readable, IDE shows the doc on hover.
 *   (b) A small registry mapping route -> tag/summary — fed to OpenAPI in ch 12.
 *
 * This file is just demonstration: nothing wires to Swagger yet.
 *
 * Run: npx tsx 02_routing_and_structure/tags_and_metadata.ts
 */

import express, { Router, type Request, type Response } from 'express';

/** Tag a route handler so the OpenAPI generator can group it later. */
type RouteMeta = { tag: string; summary: string };
const routeMeta = new WeakMap<Function, RouteMeta>();
function describe<H extends Function>(h: H, meta: RouteMeta): H {
  routeMeta.set(h, meta);
  return h;
}

const listItems = describe(
  /**
   * GET /items — list all items.
   * @tag items
   */
  function listItems(_req: Request, res: Response): void {
    res.json([{ id: 1, name: 'apple' }]);
  },
  { tag: 'items', summary: 'List items' },
);

const createItem = describe(
  function createItem(_req: Request, res: Response): void {
    res.status(201).json({ id: 2, name: 'banana' });
  },
  { tag: 'items', summary: 'Create item' },
);

const r = Router();
r.get('/', listItems);
r.post('/', createItem);

const app = express();
app.use(express.json());
app.use('/items', r);

// A debug route that dumps the metadata — proves the registry works.
app.get('/__routes', (_req, res) => {
  res.json([
    { path: '/items', method: 'GET', ...routeMeta.get(listItems) },
    { path: '/items', method: 'POST', ...routeMeta.get(createItem) },
  ]);
});

app.listen(3000, () => console.log('http://localhost:3000'));

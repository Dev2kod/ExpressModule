/**
 * express.Router() — a mini-app you mount under a prefix.
 *
 * Run: npx tsx 02_routing_and_structure/router_basics.ts
 * Try:
 *   curl http://localhost:3000/items
 *   curl http://localhost:3000/items/1
 *   curl http://localhost:3000/users
 *   curl http://localhost:3000/api/v1/users
 */

import express, { Router } from 'express';

// One router for "items"
const itemsRouter = Router();
itemsRouter.get('/', (_req, res) => res.json([{ id: 1 }, { id: 2 }]));
itemsRouter.get('/:id', (req, res) => res.json({ id: Number(req.params.id) }));

// Another for "users"
const usersRouter = Router();
usersRouter.get('/', (_req, res) => res.json([{ id: 1, email: 'a@b.com' }]));

// An "api v1" wrapper that mounts other routers
const apiV1 = Router();
apiV1.use('/users', usersRouter);

const app = express();
app.use(express.json());
app.use('/items', itemsRouter);
app.use('/users', usersRouter);
app.use('/api/v1', apiV1); // same users router, also reachable at /api/v1/users

app.listen(3000, () => console.log('http://localhost:3000'));

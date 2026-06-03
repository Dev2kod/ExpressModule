/**
 * Modular app — the layout you'll reuse for every project.
 *
 *   modular_app/
 *     index.ts          (this file: entry)
 *     routers/
 *       users.ts
 *       items.ts
 *
 * Run: npx tsx 02_routing_and_structure/modular_app/index.ts
 * Try:
 *   curl http://localhost:3000/users
 *   curl http://localhost:3000/items/1
 *   curl http://localhost:3000/health
 */

import express from 'express';
import usersRouter from './routers/users.js';
import itemsRouter from './routers/items.js';

export function createApp(): express.Express {
  const app = express();
  app.use(express.json());

  app.get('/health', (_req, res) => res.json({ status: 'ok' }));
  app.use('/users', usersRouter);
  app.use('/items', itemsRouter);

  return app;
}

// Only listen when this file is run directly — not when imported by tests.
if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, '/')}`) {
  const port = Number(process.env.PORT ?? 3000);
  createApp().listen(port, () => console.log(`http://localhost:${port}`));
}

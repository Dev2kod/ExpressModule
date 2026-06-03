/**
 * The app the test files import.
 *
 * Two principles:
 *   - createApp(deps) returns an Express app WITHOUT calling .listen()
 *   - All side-effecting deps (db, clock, logger) come in through `deps`
 */

import express from 'express';

export type AppDeps = {
  clock: () => Date;
  repo: {
    list(): Array<{ id: number; text: string }>;
    add(text: string): { id: number; text: string };
  };
};

export function createApp(deps: AppDeps): express.Express {
  const app = express();
  app.use(express.json());

  app.get('/health', (_req, res) => res.json({ status: 'ok', at: deps.clock().toISOString() }));
  app.get('/notes', (_req, res) => res.json(deps.repo.list()));
  app.post('/notes', (req, res) => {
    const text = String(req.body?.text ?? '');
    if (!text) return res.status(422).json({ error: { code: 'validation' } });
    res.status(201).json(deps.repo.add(text));
  });

  return app;
}

export function makeMemoryRepo(): AppDeps['repo'] {
  const rows: Array<{ id: number; text: string }> = [];
  let nextId = 1;
  return {
    list: () => rows.slice(),
    add: (text: string) => {
      const r = { id: nextId++, text };
      rows.push(r);
      return r;
    },
  };
}

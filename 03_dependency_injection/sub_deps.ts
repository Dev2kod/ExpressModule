/**
 * Composed dependencies — a service depends on a repo depends on a db.
 *
 * Build the graph bottom-up in createApp(). Each handler asks only for the
 * one thing it directly needs (usually the service).
 *
 * Run: npx tsx 03_dependency_injection/sub_deps.ts
 * Try:
 *   curl http://localhost:3000/notes
 */

import express from 'express';

// Pretend "db".
type Db = { rows: Map<number, { id: number; text: string }> };
function makeDb(): Db {
  return { rows: new Map([[1, { id: 1, text: 'hello' }]]) };
}

// Repo: knows how to talk to the db.
function makeNotesRepo(db: Db) {
  return {
    list: () => [...db.rows.values()],
    add: (text: string) => {
      const id = db.rows.size + 1;
      db.rows.set(id, { id, text });
      return { id, text };
    },
  };
}

// Service: business rules on top of the repo.
function makeNotesService(repo: ReturnType<typeof makeNotesRepo>) {
  return {
    listAll: () => repo.list(),
    addOrFail: (text: string) => {
      if (text.length === 0) throw new Error('text required');
      return repo.add(text);
    },
  };
}

export function createApp() {
  const db = makeDb();
  const repo = makeNotesRepo(db);
  const service = makeNotesService(repo);

  const app = express();
  app.use(express.json());

  app.get('/notes', (_req, res) => res.json(service.listAll()));
  app.post('/notes', (req, res) => {
    try {
      const note = service.addOrFail(String(req.body?.text ?? ''));
      res.status(201).json(note);
    } catch (e) {
      res.status(422).json({ error: (e as Error).message });
    }
  });
  return app;
}

if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, '/')}`) {
  createApp().listen(3000, () => console.log('http://localhost:3000'));
}

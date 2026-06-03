/**
 * Dependency injection — solutions.
 *
 * Run: node 03_dependency_injection/solutions.js
 */

import assert from 'node:assert/strict';
import express from 'express';
import request from 'supertest';

function makeRepo(clock) {
  const tasks = [];
  let nextId = 1;
  return {
    list: () => tasks,
    add: (title) => {
      const t = { id: nextId++, title, createdAt: clock().toISOString() };
      tasks.push(t);
      return t;
    },
  };
}

function createApp(deps) {
  const app = express();
  app.use(express.json());

  app.get('/tasks', (_req, res) => res.json(deps.repo.list()));
  app.post('/tasks', (req, res) => {
    const title = String(req.body?.title ?? '');
    if (!title) return res.status(422).json({ error: 'title required' });
    res.status(201).json(deps.repo.add(title));
  });

  return app;
}

async function main() {
  const clock = () => new Date('2026-05-26T10:00:00.000Z');
  const repo = makeRepo(clock);
  const app = createApp({ clock, repo });

  await request(app).post('/tasks').send({ title: 'a' }).expect(201);
  await request(app).post('/tasks').send({ title: '' }).expect(422);
  const r = await request(app).get('/tasks');
  assert.equal(r.body.length, 1);
  assert.equal(r.body[0].createdAt, '2026-05-26T10:00:00.000Z');
  console.log('All exercises passed.');
}

main();

/**
 * Express basics — solutions.
 *
 * Run: npx tsx 01_express_basics/solutions.ts
 */

import assert from 'node:assert/strict';
import express from 'express';
import request from 'supertest';
import { z } from 'zod';

const app = express();
app.use(express.json());

const BookIn = z.object({
  title: z.string().min(1).max(200),
  author: z.string().min(1),
  year: z.number().int().gte(1450).lte(2100),
  pages: z.number().int().positive().optional(),
});
type BookIn = z.infer<typeof BookIn>;

const ListQuery = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(20),
  offset: z.coerce.number().int().min(0).default(0),
});

let books: BookIn[] = [];

app.post('/books', (req, res) => {
  const parsed = BookIn.safeParse(req.body);
  if (!parsed.success) {
    return res.status(422).json({ error: { code: 'validation', issues: parsed.error.issues } });
  }
  books.push(parsed.data);
  res.status(201).json(parsed.data);
});

app.get('/books', (req, res) => {
  const parsed = ListQuery.safeParse(req.query);
  if (!parsed.success) {
    return res.status(422).json({ error: { code: 'validation', issues: parsed.error.issues } });
  }
  const { limit, offset } = parsed.data;
  res.json({ total: books.length, items: books.slice(offset, offset + limit) });
});

app.delete('/books', (_req, res) => {
  books = [];
  res.status(204).end();
});

async function main(): Promise<void> {
  let r = await request(app).post('/books').send({ title: 'Dune', author: 'Herbert', year: 1965 });
  assert.equal(r.status, 201);
  r = await request(app).post('/books').send({ title: '', author: 'x', year: 1200 });
  assert.equal(r.status, 422);
  r = await request(app).get('/books');
  assert.equal(r.body.total, 1);
  r = await request(app).get('/books?limit=-1');
  assert.equal(r.status, 422);
  r = await request(app).delete('/books');
  assert.equal(r.status, 204);
  r = await request(app).get('/books');
  assert.equal(r.body.total, 0);
  console.log('All exercises passed.');
}

main();

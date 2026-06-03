/**
 * Express basics — exercises.
 *
 * Build a tiny `/books` API. Then run this file to test yourself.
 *
 * Run: npx tsx 01_express_basics/exercises.ts
 */

import assert from 'node:assert/strict';
import express from 'express';
import request from 'supertest';
import { z } from 'zod';

const app = express();
app.use(express.json());

// ---------------------------------------------------------------------------
// 1. Define a `BookIn` Zod schema:
//      title:  string, 1..200 chars, required
//      author: string, non-empty, required
//      year:   integer, between 1450 and 2100, required
//      pages:  positive integer, optional
// ---------------------------------------------------------------------------
const BookIn = z.object({
  // TODO
});

type BookIn = z.infer<typeof BookIn>;
const books: BookIn[] = [];

// ---------------------------------------------------------------------------
// 2. POST /books
//    - 422 on invalid body (with {error:{code:'validation', issues:[...]}})
//    - 201 + the book on success
// ---------------------------------------------------------------------------
app.post('/books', (_req, _res) => {
  // TODO
});

// ---------------------------------------------------------------------------
// 3. GET /books?limit=10&offset=0
//    - default limit 20, offset 0
//    - limit 1..100, offset >= 0
//    - returns { total, items }
// ---------------------------------------------------------------------------
app.get('/books', (_req, _res) => {
  // TODO
});

// ---------------------------------------------------------------------------
// 4. DELETE /books — return 204, clear the array
// ---------------------------------------------------------------------------
app.delete('/books', (_req, _res) => {
  // TODO
});

// --- tests below — don't edit ---

async function main(): Promise<void> {
  // POST happy path
  let r = await request(app).post('/books').send({
    title: 'Dune',
    author: 'Herbert',
    year: 1965,
  });
  assert.equal(r.status, 201, r.text);
  assert.equal(r.body.title, 'Dune');

  // POST validation fail
  r = await request(app).post('/books').send({ title: '', author: 'x', year: 1200 });
  assert.equal(r.status, 422, r.text);
  assert.equal(r.body.error.code, 'validation');

  // List with default paging
  r = await request(app).get('/books');
  assert.equal(r.status, 200);
  assert.equal(r.body.total, 1);
  assert.equal(r.body.items.length, 1);

  // List with bad query
  r = await request(app).get('/books?limit=-1');
  assert.equal(r.status, 422);

  // Delete
  r = await request(app).delete('/books');
  assert.equal(r.status, 204);

  r = await request(app).get('/books');
  assert.equal(r.body.total, 0);

  console.log('All exercises passed.');
}

main();

/**
 * Error handling — exercises.
 *
 * Wire all the pieces onto a tiny /products API:
 *   - AppError + a few subclasses
 *   - asyncHandler wrapper
 *   - one error middleware in {error:{code,message,issues?}} envelope
 *   - Zod validation
 *
 * Run: npx tsx 04_error_handling/exercises.ts
 */

import assert from 'node:assert/strict';
import express, { type NextFunction, type Request, type Response } from 'express';
import request from 'supertest';
import { z } from 'zod';

// ---------------------------------------------------------------------------
// 1. AppError base + ValidationError (422) + NotFoundError (404).
// ---------------------------------------------------------------------------
// TODO

// ---------------------------------------------------------------------------
// 2. asyncHandler<T>(fn): RequestHandler — catches async rejections.
// ---------------------------------------------------------------------------
function asyncHandler(_fn: any): any {
  // TODO
}

// ---------------------------------------------------------------------------
// 3. Routes:
//      POST /products  — Zod-validate { name: str>=1, price: number>0 }; 201 + body
//      GET  /products/:id — find by id; 404 if missing
// ---------------------------------------------------------------------------
const ProductIn = z.object({
  name: z.string().min(1),
  price: z.number().positive(),
});

const products = new Map<number, { id: number; name: string; price: number }>();
let nextId = 1;

const app = express();
app.use(express.json());

// TODO: routes here

// ---------------------------------------------------------------------------
// 4. Error middleware. Shape: { error: { code, message, issues? } }
// ---------------------------------------------------------------------------
// TODO: app.use(errorMiddleware)

// --- tests below — don't edit ---

async function main(): Promise<void> {
  let r = await request(app).post('/products').send({ name: 'pen', price: 2 });
  assert.equal(r.status, 201, r.text);
  const id = r.body.id;

  r = await request(app).post('/products').send({ name: '', price: -1 });
  assert.equal(r.status, 422, r.text);
  assert.equal(r.body.error.code, 'validation');
  assert.ok(Array.isArray(r.body.error.issues));

  r = await request(app).get(`/products/${id}`);
  assert.equal(r.status, 200);
  assert.equal(r.body.name, 'pen');

  r = await request(app).get('/products/9999');
  assert.equal(r.status, 404);
  assert.equal(r.body.error.code, 'not_found');

  console.log('All exercises passed.');
}

main();

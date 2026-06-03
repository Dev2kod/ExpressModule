/**
 * Error handling — solutions.
 *
 * Run: npx tsx 04_error_handling/solutions.ts
 */

import assert from 'node:assert/strict';
import express, {
  type NextFunction,
  type Request,
  type RequestHandler,
  type Response,
} from 'express';
import request from 'supertest';
import { z } from 'zod';

class AppError extends Error {
  constructor(public readonly code: string, message: string, public readonly status = 400) {
    super(message);
  }
}
class NotFoundError extends AppError {
  constructor(message = 'Not found') {
    super('not_found', message, 404);
  }
}
class ValidationError extends AppError {
  constructor(public readonly issues: unknown) {
    super('validation', 'Validation failed', 422);
  }
}

function asyncHandler<T = unknown>(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<T>,
): RequestHandler {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

const ProductIn = z.object({
  name: z.string().min(1),
  price: z.number().positive(),
});
type Product = { id: number; name: string; price: number };
const products = new Map<number, Product>();
let nextId = 1;

const app = express();
app.use(express.json());

app.post(
  '/products',
  asyncHandler(async (req, res) => {
    const parsed = ProductIn.safeParse(req.body);
    if (!parsed.success) throw new ValidationError(parsed.error.issues);
    const p: Product = { id: nextId++, ...parsed.data };
    products.set(p.id, p);
    res.status(201).json(p);
  }),
);

app.get(
  '/products/:id',
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const p = products.get(id);
    if (!p) throw new NotFoundError();
    res.json(p);
  }),
);

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof ValidationError) {
    return res.status(err.status).json({
      error: { code: err.code, message: err.message, issues: err.issues },
    });
  }
  if (err instanceof AppError) {
    return res.status(err.status).json({ error: { code: err.code, message: err.message } });
  }
  console.error(err);
  res.status(500).json({ error: { code: 'internal', message: 'Internal Server Error' } });
});

async function main(): Promise<void> {
  let r = await request(app).post('/products').send({ name: 'pen', price: 2 });
  assert.equal(r.status, 201);
  const id = r.body.id;
  r = await request(app).post('/products').send({ name: '', price: -1 });
  assert.equal(r.status, 422);
  r = await request(app).get(`/products/${id}`);
  assert.equal(r.body.name, 'pen');
  r = await request(app).get('/products/9999');
  assert.equal(r.status, 404);
  console.log('All exercises passed.');
}

main();

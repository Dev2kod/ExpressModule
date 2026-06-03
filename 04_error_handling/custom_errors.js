/**
 * AppError — your own error class with a status code and a stable code string.
 *
 * Throw it from anywhere. The error middleware reads `status` and `code` and
 * builds a clean response.
 *
 * Run: node 04_error_handling/custom_errors.js
 * Try:
 *   curl http://localhost:3000/items/1     -> 200
 *   curl http://localhost:3000/items/999   -> 404 { error: { code: 'not_found' } }
 *   curl http://localhost:3000/items/abc   -> 400 { error: { code: 'bad_id' } }
 */

import express from 'express';
import { asyncHandler } from './async_wrapper.js';

export class AppError extends Error {
  constructor(code, message, status = 400) {
    super(message);
    this.code = code;
    this.status = status;
    this.name = 'AppError';
  }
}

export class NotFoundError extends AppError {
  constructor(message = 'Not found') {
    super('not_found', message, 404);
  }
}

export class BadRequestError extends AppError {
  constructor(code, message) {
    super(code, message, 400);
  }
}

const app = express();
app.use(express.json());

const items = new Map([[1, { id: 1, name: 'apple' }]]);

app.get(
  '/items/:id',
  asyncHandler(async (req, res) => {
    const raw = req.params.id;
    if (!/^\d+$/.test(raw)) throw new BadRequestError('bad_id', 'id must be a positive integer');
    const item = items.get(Number(raw));
    if (!item) throw new NotFoundError(`no item ${raw}`);
    res.json(item);
  }),
);

app.use((err, _req, res, _next) => {
  if (err instanceof AppError) {
    return res.status(err.status).json({ error: { code: err.code, message: err.message } });
  }
  console.error(err);
  res.status(500).json({ error: { code: 'internal', message: 'Internal Server Error' } });
});

app.listen(3000, () => console.log('http://localhost:3000'));

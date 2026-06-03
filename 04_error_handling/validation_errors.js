/**
 * Zod errors deserve their own envelope — readable and machine-friendly.
 *
 * Convert Zod issues into { field: "title", message: "...", code: "too_small" } entries.
 *
 * Run: node 04_error_handling/validation_errors.js
 * Try:
 *   curl -X POST http://localhost:3000/books -H "content-type: application/json" -d "{\"title\":\"\"}"
 */

import express from 'express';
import { z, ZodError } from 'zod';
import { asyncHandler } from './async_wrapper.js';
import { AppError } from './custom_errors.js';

class ValidationError extends AppError {
  constructor(issues) {
    super('validation', 'Validation failed', 422);
    this.issues = issues;
  }
}

const BookIn = z.object({
  title: z.string().min(1).max(200),
  year: z.number().int().gte(1450).lte(2100),
});

function parseOrThrow(schema, raw) {
  const r = schema.safeParse(raw);
  if (r.success) return r.data;
  const issues = r.error.issues.map((i) => ({
    field: i.path.join('.') || '(root)',
    message: i.message,
    code: i.code,
  }));
  throw new ValidationError(issues);
}

const app = express();
app.use(express.json());

app.post(
  '/books',
  asyncHandler(async (req, res) => {
    const body = parseOrThrow(BookIn, req.body);
    res.status(201).json(body);
  }),
);

app.use((err, _req, res, _next) => {
  if (err instanceof ValidationError) {
    return res
      .status(err.status)
      .json({ error: { code: err.code, message: err.message, issues: err.issues } });
  }
  if (err instanceof AppError) {
    return res.status(err.status).json({ error: { code: err.code, message: err.message } });
  }
  if (err instanceof ZodError) {
    // Defensive — should be caught by parseOrThrow above.
    return res.status(422).json({ error: { code: 'validation', issues: err.issues } });
  }
  console.error(err);
  res.status(500).json({ error: { code: 'internal', message: 'Internal Server Error' } });
});

app.listen(3000, () => console.log('http://localhost:3000'));

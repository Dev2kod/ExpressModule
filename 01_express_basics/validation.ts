/**
 * Validation with Zod — turn untyped input into a typed value, or 422.
 *
 * Run: npx tsx 01_express_basics/validation.ts
 * Try:
 *   curl -X POST http://localhost:3000/books -H "content-type: application/json" -d "{\"title\":\"Dune\",\"year\":1965}"
 *   curl -X POST http://localhost:3000/books -H "content-type: application/json" -d "{\"title\":\"\",\"year\":1200}"
 *   curl "http://localhost:3000/books?limit=5"
 *   curl "http://localhost:3000/books?limit=-1"
 */

import express from 'express';
import { z } from 'zod';

const app = express();
app.use(express.json());

const BookIn = z.object({
  title: z.string().min(1).max(200),
  author: z.string().min(1).default('Anonymous'),
  year: z.number().int().gte(1450).lte(2100),
  pages: z.number().int().positive().optional(),
});
// Infer the TS type from the schema — single source of truth.
type BookIn = z.infer<typeof BookIn>;

const ListQuery = z.object({
  // query values arrive as strings — coerce.
  limit: z.coerce.number().int().min(1).max(100).default(20),
  offset: z.coerce.number().int().min(0).default(0),
});

const books: BookIn[] = [];

app.post('/books', (req, res) => {
  const parsed = BookIn.safeParse(req.body);
  if (!parsed.success) {
    return res.status(422).json({
      error: { code: 'validation', issues: parsed.error.issues },
    });
  }
  books.push(parsed.data);
  res.status(201).json(parsed.data);
});

app.get('/books', (req, res) => {
  const parsed = ListQuery.safeParse(req.query);
  if (!parsed.success) {
    return res.status(422).json({
      error: { code: 'validation', issues: parsed.error.issues },
    });
  }
  const { limit, offset } = parsed.data;
  res.json({ total: books.length, items: books.slice(offset, offset + limit) });
});

app.listen(3000, () => console.log('http://localhost:3000'));

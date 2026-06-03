/**
 * Pagination — offset vs cursor.
 *
 * Offset is easy and OK up to a few thousand rows. After that, Postgres has to
 * scan and discard. Cursor pagination (use the last id) stays O(page size).
 *
 * Run: npx tsx 12_advanced_topics/pagination.ts
 */

import express from 'express';
import { z } from 'zod';
import { prisma } from '../05_database_postgres/client_singleton.js';

const app = express();
app.use(express.json());

const OffsetQ = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(20),
  offset: z.coerce.number().int().min(0).default(0),
});

const CursorQ = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(20),
  cursor: z.coerce.number().int().min(0).optional(),
});

// Offset
app.get('/notes/offset', async (req, res, next) => {
  try {
    const { limit, offset } = OffsetQ.parse(req.query);
    const [items, total] = await Promise.all([
      prisma.note.findMany({ skip: offset, take: limit, orderBy: { id: 'asc' } }),
      prisma.note.count(),
    ]);
    res.json({ items, total, offset, limit });
  } catch (e) {
    next(e);
  }
});

// Cursor
app.get('/notes/cursor', async (req, res, next) => {
  try {
    const { limit, cursor } = CursorQ.parse(req.query);
    const items = await prisma.note.findMany({
      take: limit + 1,
      ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
      orderBy: { id: 'asc' },
    });
    const hasMore = items.length > limit;
    const page = hasMore ? items.slice(0, limit) : items;
    const nextCursor = hasMore ? page[page.length - 1]?.id ?? null : null;
    res.json({ items: page, nextCursor });
  } catch (e) {
    next(e);
  }
});

app.listen(3000, () => console.log('http://localhost:3000'));

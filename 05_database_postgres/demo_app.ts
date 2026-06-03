/**
 * A small Express app wiring routes to Prisma.
 *
 * Endpoints:
 *   POST /users   { email }            -> create user
 *   GET  /users                        -> list
 *   POST /notes   { title, body, authorId }
 *   GET  /notes
 *
 * Assumes `npm run prisma:migrate` has been run.
 *
 * Run: npx tsx 05_database_postgres/demo_app.ts
 * Try:
 *   curl -X POST http://localhost:3000/users -H "content-type: application/json" -d "{\"email\":\"a@b.com\"}"
 *   curl http://localhost:3000/users
 *   curl -X POST http://localhost:3000/notes -H "content-type: application/json" -d "{\"title\":\"hi\",\"body\":\"...\",\"authorId\":1}"
 *   curl http://localhost:3000/notes
 */

import express, { type NextFunction, type Request, type Response } from 'express';
import { z } from 'zod';
import { prisma } from './client_singleton.js';

const app = express();
app.use(express.json());

const UserIn = z.object({ email: z.string().email() });
const NoteIn = z.object({
  title: z.string().min(1),
  body: z.string().min(1),
  authorId: z.number().int().positive(),
});

app.post('/users', async (req, res, next) => {
  try {
    const data = UserIn.parse(req.body);
    const user = await prisma.user.create({
      data: { ...data, passwordHash: 'placeholder' }, // real hashing in ch 06
    });
    res.status(201).json({ id: user.id, email: user.email });
  } catch (e) {
    next(e);
  }
});

app.get('/users', async (_req, res, next) => {
  try {
    const users = await prisma.user.findMany({ select: { id: true, email: true } });
    res.json(users);
  } catch (e) {
    next(e);
  }
});

app.post('/notes', async (req, res, next) => {
  try {
    const data = NoteIn.parse(req.body);
    const note = await prisma.note.create({ data });
    res.status(201).json(note);
  } catch (e) {
    next(e);
  }
});

app.get('/notes', async (_req, res, next) => {
  try {
    const notes = await prisma.note.findMany({
      orderBy: { createdAt: 'desc' },
      include: { author: { select: { email: true } } },
    });
    res.json(notes);
  } catch (e) {
    next(e);
  }
});

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof z.ZodError) {
    return res.status(422).json({ error: { code: 'validation', issues: err.issues } });
  }
  console.error(err);
  res.status(500).json({ error: { code: 'internal', message: 'Internal Server Error' } });
});

app.listen(3000, () => console.log('http://localhost:3000'));

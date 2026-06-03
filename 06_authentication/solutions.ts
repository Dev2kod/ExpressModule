/**
 * Authentication — solutions.
 *
 * Run: npx tsx 06_authentication/solutions.ts
 */

import assert from 'node:assert/strict';
import express, { type NextFunction, type Request, type Response } from 'express';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { z } from 'zod';

const SECRET = 'test-secret';

declare global {
  namespace Express {
    interface Request {
      user?: { id: string };
    }
  }
}

const Credentials = z.object({ email: z.string().email(), password: z.string().min(8) });
const NoteIn = z.object({ text: z.string().min(1) });

type User = { id: string; email: string; passwordHash: string };
const users = new Map<string, User>();
const notes: Array<{ id: number; ownerId: string; text: string }> = [];
let nextNoteId = 1;
let nextUserId = 1;

const app = express();
app.use(express.json());

app.post('/auth/register', async (req, res, next) => {
  try {
    const { email, password } = Credentials.parse(req.body);
    if (users.has(email)) return res.status(409).json({ error: { code: 'email_taken' } });
    const passwordHash = await bcrypt.hash(password, 10);
    const id = String(nextUserId++);
    users.set(email, { id, email, passwordHash });
    res.status(201).json({ id, email });
  } catch (e) {
    next(e);
  }
});

app.post('/auth/login', async (req, res, next) => {
  try {
    const { email, password } = Credentials.parse(req.body);
    const u = users.get(email);
    if (!u || !(await bcrypt.compare(password, u.passwordHash))) {
      return res.status(401).json({ error: { code: 'invalid_credentials' } });
    }
    const token = jwt.sign({ sub: u.id }, SECRET, { expiresIn: '15m' });
    res.json({ token });
  } catch (e) {
    next(e);
  }
});

function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const h = req.header('authorization') ?? '';
  if (!h.startsWith('Bearer ')) {
    res.status(401).json({ error: { code: 'unauthorized' } });
    return;
  }
  try {
    const payload = jwt.verify(h.slice(7), SECRET) as jwt.JwtPayload;
    req.user = { id: String(payload.sub) };
    next();
  } catch {
    res.status(401).json({ error: { code: 'invalid_token' } });
  }
}

app.post('/notes', requireAuth, (req, res, next) => {
  try {
    const { text } = NoteIn.parse(req.body);
    const note = { id: nextNoteId++, ownerId: req.user!.id, text };
    notes.push(note);
    res.status(201).json(note);
  } catch (e) {
    next(e);
  }
});

app.get('/notes', requireAuth, (req, res) => {
  res.json(notes.filter((n) => n.ownerId === req.user!.id));
});

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof z.ZodError) return res.status(422).json({ error: { code: 'validation' } });
  console.error(err);
  res.status(500).json({ error: { code: 'internal' } });
});

async function main(): Promise<void> {
  let r = await request(app).post('/auth/register').send({ email: 'a@b.com', password: 'longenough' });
  assert.equal(r.status, 201);
  r = await request(app).post('/auth/register').send({ email: 'a@b.com', password: 'longenough' });
  assert.equal(r.status, 409);
  r = await request(app).post('/auth/login').send({ email: 'a@b.com', password: 'longenough' });
  const tokenA = r.body.token;
  r = await request(app).get('/notes');
  assert.equal(r.status, 401);
  await request(app).post('/notes').set('authorization', `Bearer ${tokenA}`).send({ text: 'a' });
  r = await request(app).get('/notes').set('authorization', `Bearer ${tokenA}`);
  assert.equal(r.body.length, 1);
  console.log('All exercises passed.');
}

main();

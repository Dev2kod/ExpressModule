/**
 * Register + login — full flow with Prisma.
 *
 *   POST /auth/register { email, password } -> 201 { id, email }
 *   POST /auth/login    { email, password } -> 200 { token }
 *
 * Requires the database to be running. From the tut root:
 *   docker compose up -d db
 *   npm run prisma:migrate
 *
 * Run: npx tsx 06_authentication/register_login.ts
 * Try:
 *   curl -X POST http://localhost:3000/auth/register -H "content-type: application/json" -d "{\"email\":\"x@y.com\",\"password\":\"secret123\"}"
 *   curl -X POST http://localhost:3000/auth/login    -H "content-type: application/json" -d "{\"email\":\"x@y.com\",\"password\":\"secret123\"}"
 */

import 'dotenv/config';
import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { prisma } from '../05_database_postgres/client_singleton.js';

const SECRET = process.env.JWT_SECRET ?? 'dev-secret-not-for-prod';
const ROUNDS = 12;

const Credentials = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

const app = express();
app.use(express.json());

app.post('/auth/register', async (req, res, next) => {
  try {
    const { email, password } = Credentials.parse(req.body);
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return res.status(409).json({ error: { code: 'email_taken' } });

    const passwordHash = await bcrypt.hash(password, ROUNDS);
    const user = await prisma.user.create({ data: { email, passwordHash } });
    res.status(201).json({ id: user.id, email: user.email });
  } catch (e) {
    next(e);
  }
});

app.post('/auth/login', async (req, res, next) => {
  try {
    const { email, password } = Credentials.parse(req.body);
    const user = await prisma.user.findUnique({ where: { email } });
    // Same response whether the email or the password was wrong — don't leak which.
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ error: { code: 'invalid_credentials' } });
    }
    const token = jwt.sign({ sub: String(user.id) }, SECRET, { expiresIn: '30m' });
    res.json({ token });
  } catch (e) {
    next(e);
  }
});

app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  if (err instanceof z.ZodError) return res.status(422).json({ error: { code: 'validation', issues: err.issues } });
  console.error(err);
  res.status(500).json({ error: { code: 'internal' } });
});

app.listen(3000, () => console.log('http://localhost:3000'));

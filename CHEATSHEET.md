# Express Cheat Sheet

One page. Keep open while coding.

## App skeleton

```ts
import express from 'express';

export function createApp(deps: { db?: unknown } = {}) {
  const app = express();
  app.use(express.json());
  app.locals.deps = deps;

  app.get('/health', (_req, res) => res.json({ status: 'ok' }));

  app.use(errorMiddleware);
  return app;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const port = Number(process.env.PORT ?? 3000);
  createApp().listen(port, () => console.log(`http://localhost:${port}`));
}
```

## Routing

```ts
import { Router } from 'express';
const r = Router();
r.get('/', list);
r.post('/', create);
r.get('/:id', getOne);
r.patch('/:id', update);
r.delete('/:id', remove);
export default r;
// in app: app.use('/items', itemsRouter);
```

## Zod request validation

```ts
import { z } from 'zod';

const BodySchema = z.object({
  title: z.string().min(1).max(200),
  pages: z.number().int().positive().optional(),
});

app.post('/books', (req, res) => {
  const parsed = BodySchema.safeParse(req.body);
  if (!parsed.success) return res.status(422).json({ error: { code: 'validation', issues: parsed.error.issues } });
  // parsed.data is fully typed
});
```

## Async handler wrapper

```ts
const asyncHandler =
  <T>(fn: (req: Request, res: Response, next: NextFunction) => Promise<T>) =>
  (req: Request, res: Response, next: NextFunction) => Promise.resolve(fn(req, res, next)).catch(next);
```

## Error middleware (last)

```ts
function errorMiddleware(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof AppError) return res.status(err.status).json({ error: { code: err.code, message: err.message } });
  console.error(err);
  res.status(500).json({ error: { code: 'internal', message: 'Internal Server Error' } });
}
```

## Prisma singleton

```ts
import { PrismaClient } from '@prisma/client';
declare global { var __prisma: PrismaClient | undefined; }
export const prisma = globalThis.__prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== 'production') globalThis.__prisma = prisma;
```

## JWT

```ts
import jwt from 'jsonwebtoken';
const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET!, { expiresIn: '15m' });
const payload = jwt.verify(token, process.env.JWT_SECRET!) as { sub: string };
```

## Auth middleware

```ts
export function requireAuth(req: Request, _res: Response, next: NextFunction) {
  const h = req.header('authorization') ?? '';
  if (!h.startsWith('Bearer ')) throw new AppError('unauthorized', 'Missing bearer token', 401);
  const payload = jwt.verify(h.slice(7), process.env.JWT_SECRET!) as { sub: string };
  (req as any).user = { id: payload.sub };
  next();
}
```

## vitest + supertest

```ts
import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from './app';

describe('health', () => {
  it('returns ok', async () => {
    const res = await request(createApp()).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});
```

## CORS / helmet

```ts
import cors from 'cors';
import helmet from 'helmet';
app.use(helmet());
app.use(cors({ origin: ['http://localhost:5173'], credentials: true }));
```

## WebSocket (`ws`)

```ts
import { WebSocketServer } from 'ws';
const wss = new WebSocketServer({ server });
wss.on('connection', (ws) => ws.on('message', (m) => ws.send(`echo: ${m}`)));
```

## Status codes you'll actually use

| Code | When |
|------|------|
| 200  | GET ok, PUT ok with body |
| 201  | POST created |
| 204  | DELETE or update ok, no body |
| 400  | malformed request |
| 401  | missing/invalid auth |
| 403  | authenticated but not allowed |
| 404  | not found |
| 409  | conflict (duplicate, version) |
| 422  | validation failed |
| 429  | rate limited |
| 500  | server bug — fix it |

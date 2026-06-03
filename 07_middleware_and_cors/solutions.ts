/**
 * Middleware — solutions.
 *
 * Run: npx tsx 07_middleware_and_cors/solutions.ts
 */

import assert from 'node:assert/strict';
import express, { type NextFunction, type Request, type Response } from 'express';
import request from 'supertest';
import cors from 'cors';
import { randomUUID } from 'node:crypto';

declare global {
  namespace Express {
    interface Request {
      id?: string;
    }
  }
}

function requestId(req: Request, res: Response, next: NextFunction): void {
  const id = req.header('x-request-id') ?? randomUUID();
  req.id = id;
  res.setHeader('x-request-id', id);
  next();
}

function timing(_req: Request, res: Response, next: NextFunction): void {
  const start = process.hrtime.bigint();
  const send = res.send.bind(res);
  res.send = (body) => {
    const ms = Number(process.hrtime.bigint() - start) / 1e6;
    res.setHeader('Server-Timing', `total;dur=${ms.toFixed(1)}`);
    return send(body);
  };
  next();
}

function createApp(): express.Express {
  const app = express();
  app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
  app.use(requestId);
  app.use(timing);
  app.get('/', (_req, res) => res.json({ ok: true }));
  return app;
}

async function main(): Promise<void> {
  const app = createApp();
  let r = await request(app).get('/').set('x-request-id', 'abc-123');
  assert.equal(r.headers['x-request-id'], 'abc-123');
  r = await request(app).get('/');
  assert.ok(r.headers['x-request-id']);
  assert.ok(r.headers['server-timing']?.startsWith('total;dur='));
  r = await request(app).options('/').set('origin', 'http://localhost:5173').set('access-control-request-method', 'GET');
  assert.equal(r.headers['access-control-allow-origin'], 'http://localhost:5173');
  console.log('All exercises passed.');
}

main();

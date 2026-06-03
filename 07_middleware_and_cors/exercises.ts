/**
 * Middleware — exercises.
 *
 * Compose CORS + request-id + timing on one app. Assert on response headers.
 *
 * Run: npx tsx 07_middleware_and_cors/exercises.ts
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

// ---------------------------------------------------------------------------
// 1. requestId middleware (reuse X-Request-ID if present, else uuid).
// ---------------------------------------------------------------------------
function requestId(_req: Request, _res: Response, _next: NextFunction): void {
  // TODO
}

// ---------------------------------------------------------------------------
// 2. timing middleware — sets Server-Timing header before res.send.
// ---------------------------------------------------------------------------
function timing(_req: Request, _res: Response, _next: NextFunction): void {
  // TODO
}

// ---------------------------------------------------------------------------
// 3. Wire the app:
//    - cors with origin 'http://localhost:5173' allowed
//    - requestId
//    - timing
//    - GET / -> 200 { ok:true }
// ---------------------------------------------------------------------------
function createApp(): express.Express {
  const app = express();
  // TODO
  app.get('/', (_req, res) => res.json({ ok: true }));
  return app;
}

// --- tests below — don't edit ---

async function main(): Promise<void> {
  const app = createApp();

  // request-id echoed
  let r = await request(app).get('/').set('x-request-id', 'abc-123');
  assert.equal(r.headers['x-request-id'], 'abc-123');

  // request-id generated
  r = await request(app).get('/');
  assert.ok(r.headers['x-request-id']);
  assert.notEqual(r.headers['x-request-id'], 'abc-123');

  // Server-Timing present
  r = await request(app).get('/');
  assert.ok(r.headers['server-timing']?.startsWith('total;dur='));

  // CORS preflight
  r = await request(app)
    .options('/')
    .set('origin', 'http://localhost:5173')
    .set('access-control-request-method', 'GET');
  assert.equal(r.headers['access-control-allow-origin'], 'http://localhost:5173');

  console.log('All exercises passed.');
}

main();

/**
 * M1 smoke test — health endpoint.
 *
 * Run: npm test tests/health.spec.ts
 */

import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';

describe('GET /health', () => {
  it('returns 200 { status: "ok" }', async () => {
    const app = createApp();
    const r = await request(app).get('/health');
    expect(r.status).toBe(200);
    expect(r.body.status).toBe('ok');
  });

  it('echoes X-Request-ID', async () => {
    const app = createApp();
    const r = await request(app).get('/health').set('x-request-id', 'test-req-1');
    expect(r.headers['x-request-id']).toBe('test-req-1');
  });
});

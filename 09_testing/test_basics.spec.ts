/**
 * test_basics.spec.ts — vitest + supertest happy paths.
 *
 * Run: npm test 09_testing/test_basics.spec.ts
 */

import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp, makeMemoryRepo } from './app_under_test.js';

const fixedClock = () => new Date('2026-01-01T00:00:00.000Z');

describe('GET /health', () => {
  it('returns status + clock', async () => {
    const app = createApp({ clock: fixedClock, repo: makeMemoryRepo() });
    const r = await request(app).get('/health');
    expect(r.status).toBe(200);
    expect(r.body.status).toBe('ok');
    expect(r.body.at).toBe('2026-01-01T00:00:00.000Z');
  });
});

describe('POST /notes', () => {
  it('creates + lists', async () => {
    const app = createApp({ clock: fixedClock, repo: makeMemoryRepo() });

    let r = await request(app).post('/notes').send({ text: 'hi' });
    expect(r.status).toBe(201);
    expect(r.body.id).toBe(1);

    r = await request(app).post('/notes').send({ text: '' });
    expect(r.status).toBe(422);

    r = await request(app).get('/notes');
    expect(r.body.length).toBe(1);
  });
});

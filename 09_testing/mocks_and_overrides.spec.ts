/**
 * mocks_and_overrides.spec.ts — when you DO want a fake.
 *
 * Pure unit tests: pass a fake repo to createApp(). No DB, no network, sub-ms.
 *
 * Run: npm test 09_testing/mocks_and_overrides.spec.ts
 */

import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import { createApp, type AppDeps } from './app_under_test.js';

describe('handler logic with a fake repo', () => {
  it('passes 422 through without touching repo.add', async () => {
    const repo: AppDeps['repo'] = {
      list: vi.fn().mockReturnValue([]),
      add: vi.fn(),
    };
    const app = createApp({ clock: () => new Date(), repo });

    const r = await request(app).post('/notes').send({ text: '' });

    expect(r.status).toBe(422);
    expect(repo.add).not.toHaveBeenCalled();
  });

  it('calls repo.add with parsed text on 201', async () => {
    const repo: AppDeps['repo'] = {
      list: vi.fn().mockReturnValue([]),
      add: vi.fn().mockReturnValue({ id: 99, text: 'parsed' }),
    };
    const app = createApp({ clock: () => new Date(), repo });

    const r = await request(app).post('/notes').send({ text: 'parsed' });

    expect(r.status).toBe(201);
    expect(r.body.id).toBe(99);
    expect(repo.add).toHaveBeenCalledWith('parsed');
  });
});

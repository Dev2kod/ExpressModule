/**
 * Test fixtures — small helpers that hide setup boilerplate.
 *
 * `withAuthUser(app)` registers + logs in a user, returns a supertest agent
 * with the Bearer token already attached.
 *
 * Used by tests that need an authenticated client.
 */

import request from 'supertest';
import type { Express } from 'express';

export async function withAuthUser(
  app: Express,
  email = 'fixture@example.com',
  password = 'longenough',
): Promise<{ token: string; userId: number; api: ReturnType<typeof bearerAgent> }> {
  await request(app).post('/auth/register').send({ email, password });
  const login = await request(app).post('/auth/login').send({ email, password });
  const token: string = login.body.token;
  const userId: number = login.body.userId ?? 0;
  return { token, userId, api: bearerAgent(app, token) };
}

function bearerAgent(app: Express, token: string) {
  return {
    get: (url: string) => request(app).get(url).set('authorization', `Bearer ${token}`),
    post: (url: string) => request(app).post(url).set('authorization', `Bearer ${token}`),
    patch: (url: string) => request(app).patch(url).set('authorization', `Bearer ${token}`),
    delete: (url: string) => request(app).delete(url).set('authorization', `Bearer ${token}`),
  };
}

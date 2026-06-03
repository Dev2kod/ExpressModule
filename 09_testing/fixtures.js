/**
 * Test fixtures — small helpers that hide setup boilerplate.
 *
 * `withAuthUser(app)` registers + logs in a user, returns a supertest agent
 * with the Bearer token already attached.
 *
 * Used by tests that need an authenticated client.
 */

import request from 'supertest';

export async function withAuthUser(
  app,
  email = 'fixture@example.com',
  password = 'longenough',
) {
  await request(app).post('/auth/register').send({ email, password });
  const login = await request(app).post('/auth/login').send({ email, password });
  const token = login.body.token;
  const userId = login.body.userId ?? 0;
  return { token, userId, api: bearerAgent(app, token) };
}

function bearerAgent(app, token) {
  return {
    get: (url) => request(app).get(url).set('authorization', `Bearer ${token}`),
    post: (url) => request(app).post(url).set('authorization', `Bearer ${token}`),
    patch: (url) => request(app).patch(url).set('authorization', `Bearer ${token}`),
    delete: (url) => request(app).delete(url).set('authorization', `Bearer ${token}`),
  };
}

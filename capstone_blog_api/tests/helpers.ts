/**
 * authClient(app) — register + log in a user, return a supertest agent with
 * the Bearer token attached.
 *
 * TODO(milestone 5): implement; depends on auth endpoints (M2).
 */

import request from 'supertest';
import type { Express } from 'express';

export async function authClient(
  _app: Express,
  _email = 'fixture@example.com',
  _password = 'longenough',
) {
  // TODO(milestone 5)
  return {
    token: '',
    userId: 0,
    api: request(_app),
  };
}

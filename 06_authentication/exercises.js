/**
 * Authentication — exercises.
 *
 * Wire JWT auth onto a tiny notes API. No database — keep notes in-memory.
 *
 * Run: node 06_authentication/exercises.js
 */

import assert from 'node:assert/strict';
import express from 'express';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { z } from 'zod';

const SECRET = 'test-secret';

const app = express();
app.use(express.json());

const users = new Map();
const notes = [];
let nextNoteId = 1;

// ---------------------------------------------------------------------------
// 1. POST /auth/register { email, password }
//    - 409 if email exists
//    - 201 { id, email }
// ---------------------------------------------------------------------------
// TODO

// ---------------------------------------------------------------------------
// 2. POST /auth/login { email, password }
//    - 401 on bad creds
//    - 200 { token } on success
// ---------------------------------------------------------------------------
// TODO

// ---------------------------------------------------------------------------
// 3. `requireAuth` middleware (sets req.user = { id })
// ---------------------------------------------------------------------------
function requireAuth(_req, _res, _next) {
  // TODO
}

// ---------------------------------------------------------------------------
// 4. POST /notes { text }     -> create (owner = req.user.id)
//    GET  /notes              -> list only YOUR notes
// ---------------------------------------------------------------------------
// TODO

// --- tests below — don't edit ---

async function main() {
  // register A
  let r = await request(app).post('/auth/register').send({ email: 'a@b.com', password: 'longenough' });
  assert.equal(r.status, 201);

  // duplicate
  r = await request(app).post('/auth/register').send({ email: 'a@b.com', password: 'longenough' });
  assert.equal(r.status, 409);

  // register B
  r = await request(app).post('/auth/register').send({ email: 'b@b.com', password: 'longenough' });
  assert.equal(r.status, 201);

  // login wrong
  r = await request(app).post('/auth/login').send({ email: 'a@b.com', password: 'wrong-pass' });
  assert.equal(r.status, 401);

  // login A
  r = await request(app).post('/auth/login').send({ email: 'a@b.com', password: 'longenough' });
  assert.equal(r.status, 200);
  const tokenA = r.body.token;

  // login B
  r = await request(app).post('/auth/login').send({ email: 'b@b.com', password: 'longenough' });
  const tokenB = r.body.token;

  // unauth
  r = await request(app).get('/notes');
  assert.equal(r.status, 401);

  // A creates one, B creates one
  await request(app).post('/notes').set('authorization', `Bearer ${tokenA}`).send({ text: 'a note' });
  await request(app).post('/notes').set('authorization', `Bearer ${tokenB}`).send({ text: 'b note' });

  // A only sees A's
  r = await request(app).get('/notes').set('authorization', `Bearer ${tokenA}`);
  assert.equal(r.status, 200);
  assert.equal(r.body.length, 1);
  assert.equal(r.body[0].text, 'a note');

  console.log('All exercises passed.');
}

main();

/**
 * Status codes you actually use, and what each one means.
 *
 * 200 OK            — GET ok, or PUT/PATCH ok with body.
 * 201 Created       — POST that created something. Include the new resource.
 * 204 No Content    — DELETE ok, or PATCH ok with nothing useful to return.
 * 400 Bad Request   — request is malformed (bad JSON, wrong shape).
 * 401 Unauthorized  — missing or invalid auth.
 * 403 Forbidden     — authenticated but not allowed to do this.
 * 404 Not Found     — resource doesn't exist.
 * 409 Conflict      — request is valid but conflicts with state (duplicate).
 * 422 Unprocessable — validation failed on a well-formed request.
 * 429 Too Many      — rate-limited.
 * 500 Internal      — server bug. Fix it.
 *
 * Run: npx tsx 01_express_basics/status_codes.ts
 */

import express from 'express';

const app = express();
app.use(express.json());

type User = { id: number; email: string };
const users: User[] = [{ id: 1, email: 'a@b.com' }];
let nextId = 2;

app.post('/users', (req, res) => {
  const email = req.body?.email;
  if (typeof email !== 'string') {
    return res.status(422).json({ error: { code: 'validation', field: 'email' } });
  }
  if (users.some((u) => u.email === email)) {
    return res.status(409).json({ error: { code: 'conflict', message: 'email taken' } });
  }
  const u: User = { id: nextId++, email };
  users.push(u);
  res.status(201).location(`/users/${u.id}`).json(u);
});

app.delete('/users/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = users.findIndex((u) => u.id === id);
  if (idx === -1) return res.status(404).json({ error: { code: 'not_found' } });
  users.splice(idx, 1);
  // No body to return — 204 is more honest than 200 with {}
  res.status(204).end();
});

app.listen(3000, () => console.log('http://localhost:3000'));

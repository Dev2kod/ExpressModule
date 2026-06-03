import { Router, type Request, type Response } from 'express';
import { z } from 'zod';
import { NotFoundError } from '../app.js';

type Todo = { id: number; title: string; done: boolean };
const todos: Todo[] = [];
let nextId = 1;

const TodoIn = z.object({ title: z.string().min(1) });
const TodoPatch = z.object({
  title: z.string().min(1).optional(),
  done: z.boolean().optional(),
});

function find(id: number): Todo {
  const t = todos.find((x) => x.id === id);
  if (!t) throw new NotFoundError();
  return t;
}

const r = Router();

r.get('/', (_req, res) => res.json(todos));

r.post('/', (req, res) => {
  const { title } = TodoIn.parse(req.body);
  const t: Todo = { id: nextId++, title, done: false };
  todos.push(t);
  res.status(201).json(t);
});

r.get('/:id', (req, res) => {
  res.json(find(Number(req.params.id)));
});

r.patch('/:id', (req, res) => {
  const t = find(Number(req.params.id));
  const patch = TodoPatch.parse(req.body);
  Object.assign(t, patch);
  res.json(t);
});

r.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = todos.findIndex((x) => x.id === id);
  if (idx === -1) throw new NotFoundError();
  todos.splice(idx, 1);
  res.status(204).end();
});

r.post('/:id/complete', (req, res) => {
  const t = find(Number(req.params.id));
  t.done = true;
  res.json(t);
});

export default r;

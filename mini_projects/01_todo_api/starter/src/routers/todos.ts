/**
 * Todos router — fill in the TODO handlers below.
 *
 * Use the schemas in TodoIn / TodoPatch (defined below) for validation.
 * Throw NotFoundError / ValidationError; the error middleware turns them
 * into responses.
 */

import { Router, type Request, type Response } from 'express';
import { z } from 'zod';

type Todo = { id: number; title: string; done: boolean };
const todos: Todo[] = [];
let nextId = 1;

const TodoIn = z.object({ title: z.string().min(1) });
const TodoPatch = z.object({ title: z.string().min(1).optional(), done: z.boolean().optional() });

const r = Router();

// TODO: GET / — list all todos
// TODO: POST / — validate body with TodoIn, push to todos, 201 + new todo
// TODO: GET /:id — find by id, 404 if missing
// TODO: PATCH /:id — validate with TodoPatch, merge, return updated, 404 if missing
// TODO: DELETE /:id — splice it out, 204; 404 if missing
// TODO: POST /:id/complete — set done=true, return updated; 404 if missing

export default r;

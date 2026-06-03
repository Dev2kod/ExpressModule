/**
 * createApp() — wire middleware + routers + error handler.
 *
 * TODO: import todos router and mount it under /todos.
 * TODO: register the error middleware AFTER all routes.
 */

import express, { type NextFunction, type Request, type Response } from 'express';
import todosRouter from './routers/todos.js';

export function createApp(): express.Express {
  const app = express();
  app.use(express.json());

  app.get('/health', (_req, res) => res.json({ status: 'ok' }));

  // TODO: app.use('/todos', todosRouter);

  // TODO: error middleware here — 4-arg signature.
  // It should return {error:{code,message,issues?}} consistently.

  return app;
}

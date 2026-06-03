import express from 'express';
import { z, ZodError } from 'zod';
import todosRouter from './routers/todos.js';

class AppError extends Error {
  constructor(code, message, status = 400) {
    super(message);
    this.code = code;
    this.status = status;
  }
}
export class NotFoundError extends AppError {
  constructor() {
    super('not_found', 'Resource not found', 404);
  }
}

export function createApp() {
  const app = express();
  app.use(express.json());
  app.get('/health', (_req, res) => res.json({ status: 'ok' }));
  app.use('/todos', todosRouter);

  app.use((err, _req, res, _next) => {
    if (err instanceof ZodError) {
      return res.status(422).json({
        error: { code: 'validation', message: 'Validation failed', issues: err.issues },
      });
    }
    if (err instanceof AppError) {
      return res.status(err.status).json({ error: { code: err.code, message: err.message } });
    }
    console.error(err);
    res.status(500).json({ error: { code: 'internal', message: 'Internal Server Error' } });
  });

  return app;
}

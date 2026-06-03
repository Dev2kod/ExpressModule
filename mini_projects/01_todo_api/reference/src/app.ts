import express, { type NextFunction, type Request, type Response } from 'express';
import { z, ZodError } from 'zod';
import todosRouter from './routers/todos.js';

class AppError extends Error {
  constructor(public readonly code: string, message: string, public readonly status = 400) {
    super(message);
  }
}
export class NotFoundError extends AppError {
  constructor() {
    super('not_found', 'Resource not found', 404);
  }
}

export function createApp(): express.Express {
  const app = express();
  app.use(express.json());
  app.get('/health', (_req, res) => res.json({ status: 'ok' }));
  app.use('/todos', todosRouter);

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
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

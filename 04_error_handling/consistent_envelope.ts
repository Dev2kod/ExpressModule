/**
 * One envelope shape, every error. That's the rule.
 *
 *   { error: { code: string, message: string, details?: unknown } }
 *
 * Status codes vary; the shape doesn't. Clients can write ONE parser.
 *
 * Run: npx tsx 04_error_handling/consistent_envelope.ts
 * Try:
 *   curl http://localhost:3000/explode/auth     -> 401
 *   curl http://localhost:3000/explode/forbid   -> 403
 *   curl http://localhost:3000/explode/missing  -> 404
 *   curl http://localhost:3000/explode/dupe     -> 409
 *   curl http://localhost:3000/explode/oops     -> 500
 */

import express, { type NextFunction, type Request, type Response } from 'express';
import { asyncHandler } from './async_wrapper.js';
import { AppError } from './custom_errors.js';

class AuthError extends AppError {
  constructor() {
    super('unauthorized', 'Missing or invalid credentials', 401);
  }
}
class ForbiddenError extends AppError {
  constructor() {
    super('forbidden', 'You may not do that', 403);
  }
}
class NotFoundError extends AppError {
  constructor() {
    super('not_found', 'Resource not found', 404);
  }
}
class ConflictError extends AppError {
  constructor() {
    super('conflict', 'Resource already exists', 409);
  }
}

const app = express();
app.use(express.json());

app.get(
  '/explode/:kind',
  asyncHandler(async (req, _res) => {
    switch (req.params.kind) {
      case 'auth':
        throw new AuthError();
      case 'forbid':
        throw new ForbiddenError();
      case 'missing':
        throw new NotFoundError();
      case 'dupe':
        throw new ConflictError();
      default:
        throw new Error('unhandled — should become a 500');
    }
  }),
);

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof AppError) {
    return res.status(err.status).json({ error: { code: err.code, message: err.message } });
  }
  console.error(err);
  res.status(500).json({ error: { code: 'internal', message: 'Internal Server Error' } });
});

app.listen(3000, () => console.log('http://localhost:3000'));

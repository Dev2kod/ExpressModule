import type { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';

export class AppError extends Error {
  constructor(
    public readonly code: string,
    message: string,
    public readonly status = 400,
  ) {
    super(message);
  }
}

export class NotFoundError extends AppError {
  constructor() {
    super('not_found', 'Resource not found', 404);
  }
}

export class UnauthorizedError extends AppError {
  constructor(code = 'unauthorized') {
    super(code, 'Unauthorized', 401);
  }
}

export class ForbiddenError extends AppError {
  constructor() {
    super('forbidden', 'Forbidden', 403);
  }
}

export class ConflictError extends AppError {
  constructor(code: string, message: string) {
    super(code, message, 409);
  }
}

export function errorMiddleware(
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof ZodError) {
    res.status(422).json({
      error: { code: 'validation', message: 'Validation failed', issues: err.issues },
    });
    return;
  }
  if (err instanceof AppError) {
    res.status(err.status).json({ error: { code: err.code, message: err.message } });
    return;
  }
  req.log?.error?.({ err }, 'unhandled');
  res.status(500).json({ error: { code: 'internal', message: 'Internal Server Error' } });
}

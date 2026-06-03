/**
 * requireAuth middleware. Used from M2 onwards.
 *
 * Reads `Authorization: Bearer <token>`, verifies, attaches req.user.
 */

import { verifyToken } from '../core/security.js';
import { UnauthorizedError } from './error.js';

export function requireAuth(req, _res, next) {
  const header = req.header('authorization') ?? '';
  if (!header.startsWith('Bearer ')) {
    return next(new UnauthorizedError('unauthorized'));
  }
  try {
    const { sub } = verifyToken(header.slice('Bearer '.length));
    req.user = { id: Number(sub) };
    next();
  } catch {
    next(new UnauthorizedError('invalid_token'));
  }
}

/**
 * Augment Express Request with our custom fields.
 */

import 'express';
import type { Logger } from 'pino';

declare global {
  namespace Express {
    interface Request {
      id?: string;
      user?: { id: number };
      log?: Logger;
    }
  }
}

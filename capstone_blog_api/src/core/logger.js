/**
 * pino logger + pino-http middleware. Bound with the request-id.
 */

import pino from 'pino';
import pinoHttp from 'pino-http';
import { settings } from './config.js';

export const logger = pino({
  level: settings.LOG_LEVEL,
  base: { service: 'blog-api', env: settings.NODE_ENV },
});

export const httpLogger = pinoHttp({
  logger,
  customProps: (req) => ({ requestId: req.id }),
  customLogLevel: (_req, res, err) => {
    if (err) return 'error';
    if (res.statusCode >= 500) return 'error';
    if (res.statusCode >= 400) return 'warn';
    return 'info';
  },
});

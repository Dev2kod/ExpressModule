/**
 * Structured logging with pino — JSON one-line-per-event, fast.
 *
 * Levels: trace < debug < info < warn < error < fatal.
 * Bind context once (logger.child({ requestId })) and reuse.
 *
 * Run: npx tsx 12_advanced_topics/structured_logging.ts
 * Run pretty-printed (dev):
 *   npx tsx 12_advanced_topics/structured_logging.ts | npx pino-pretty
 */

import express from 'express';
import pino from 'pino';
import pinoHttp from 'pino-http';
import { randomUUID } from 'node:crypto';

const logger = pino({
  level: process.env.LOG_LEVEL ?? 'info',
  base: { service: 'node-tut', env: process.env.APP_ENV ?? 'dev' },
});

const app = express();

app.use((req, res, next) => {
  (req as express.Request & { id?: string }).id =
    req.header('x-request-id') ?? randomUUID();
  res.setHeader('x-request-id', (req as express.Request & { id?: string }).id!);
  next();
});

app.use(
  pinoHttp({
    logger,
    customProps: (req) => ({ requestId: (req as express.Request & { id?: string }).id }),
    customLogLevel: (_req, res, err) => {
      if (err) return 'error';
      if (res.statusCode >= 500) return 'error';
      if (res.statusCode >= 400) return 'warn';
      return 'info';
    },
  }),
);

app.get('/', (req, res) => {
  req.log.debug('hit /');
  req.log.info({ action: 'visit' }, 'home');
  res.json({ ok: true });
});

app.get('/boom', (_req, _res, next) => next(new Error('intentional')));

app.use(
  (err: unknown, req: express.Request, res: express.Response, _next: express.NextFunction) => {
    req.log.error({ err }, 'unhandled');
    res.status(500).json({ error: { code: 'internal' } });
  },
);

app.listen(3000, () => logger.info({ port: 3000 }, 'listening'));

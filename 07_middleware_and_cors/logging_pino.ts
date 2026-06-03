/**
 * pino-http — one JSON log line per request, with method, url, status, latency.
 *
 * pino is fast (~5x morgan) and outputs JSON by default — perfect for shipping
 * to Datadog, Loki, CloudWatch, etc.
 *
 * For local dev, pipe through `pino-pretty` for human-readable output:
 *   npx tsx 07_middleware_and_cors/logging_pino.ts | npx pino-pretty
 *
 * Run: npx tsx 07_middleware_and_cors/logging_pino.ts
 * Try:
 *   curl http://localhost:3000/
 *   curl http://localhost:3000/boom
 */

import express from 'express';
import pinoHttp from 'pino-http';
import pino from 'pino';

const logger = pino({ level: process.env.LOG_LEVEL ?? 'info' });

const app = express();
app.use(pinoHttp({ logger }));
app.use(express.json());

app.get('/', (req, res) => {
  req.log.info('hello handler');
  res.json({ ok: true });
});

app.get('/boom', (_req, _res, next) => {
  next(new Error('intentional'));
});

app.use((err: unknown, req: express.Request, res: express.Response, _next: express.NextFunction) => {
  req.log.error({ err }, 'unhandled');
  res.status(500).json({ error: { code: 'internal' } });
});

app.listen(3000, () => logger.info({ port: 3000 }, 'listening'));

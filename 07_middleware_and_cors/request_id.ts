/**
 * Request ID — one ID per request, propagated everywhere.
 *
 * If the client sends `X-Request-ID`, reuse it. Otherwise generate a UUID.
 * Attach to req, echo back on the response, and put it on every log line.
 *
 * Run: npx tsx 07_middleware_and_cors/request_id.ts
 * Try:
 *   curl -i http://localhost:3000/
 *   curl -i -H "x-request-id: my-id-123" http://localhost:3000/
 */

import express, { type NextFunction, type Request, type Response } from 'express';
import { randomUUID } from 'node:crypto';
import pinoHttp from 'pino-http';
import pino from 'pino';

declare global {
  namespace Express {
    interface Request {
      id?: string;
    }
  }
}

function requestId(req: Request, res: Response, next: NextFunction): void {
  const id = req.header('x-request-id') ?? randomUUID();
  req.id = id;
  res.setHeader('x-request-id', id);
  next();
}

const logger = pino();
const app = express();
app.use(requestId);
app.use(
  pinoHttp({
    logger,
    customProps: (req) => ({ requestId: (req as Request).id }),
  }),
);

app.get('/', (req, res) => {
  req.log.info('hello');
  res.json({ id: req.id });
});

app.listen(3000, () => logger.info('listening on 3000'));

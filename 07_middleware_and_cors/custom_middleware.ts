/**
 * Custom middleware — measure handler time and send it as `Server-Timing`.
 *
 * The signature is `(req, res, next)`. Mutate, short-circuit, or call next().
 *
 * Run: npx tsx 07_middleware_and_cors/custom_middleware.ts
 * Try:
 *   curl -i http://localhost:3000/slow
 *   # look for `Server-Timing: total;dur=...` in the response headers.
 */

import express, { type NextFunction, type Request, type Response } from 'express';

function timing(req: Request, res: Response, next: NextFunction): void {
  const start = process.hrtime.bigint();
  res.on('finish', () => {
    const ms = Number(process.hrtime.bigint() - start) / 1e6;
    // The header has already been sent. We can only log it now.
    console.log(`${req.method} ${req.url} ${res.statusCode} ${ms.toFixed(1)}ms`);
  });
  // Schedule the header BEFORE the response is sent.
  const send = res.send.bind(res);
  res.send = (body) => {
    const ms = Number(process.hrtime.bigint() - start) / 1e6;
    res.setHeader('Server-Timing', `total;dur=${ms.toFixed(1)}`);
    return send(body);
  };
  next();
}

const app = express();
app.use(timing);

app.get('/fast', (_req, res) => res.json({ ok: true }));

app.get('/slow', async (_req, res) => {
  await new Promise((r) => setTimeout(r, 120));
  res.json({ ok: true });
});

app.listen(3000, () => console.log('http://localhost:3000'));

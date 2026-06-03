/**
 * express.json() — parses application/json request bodies.
 *
 * Without it, req.body is undefined for JSON POSTs. With it, you get an object.
 * You also choose a body size limit (default 100kb).
 *
 * Run: npx tsx 01_express_basics/json_parsing.ts
 * Try:
 *   curl -X POST http://localhost:3000/json -H "content-type: application/json" -d "{\"a\":1}"
 *   curl -X POST http://localhost:3000/json -H "content-type: application/json" -d "not json"
 *   curl -X POST http://localhost:3000/json -H "content-type: application/json" --data-binary @big.json
 */

import express from 'express';

const app = express();

// `limit` accepts any byte-size string. Pick the smallest that fits real use.
app.use(express.json({ limit: '10kb' }));

// Malformed-JSON middleware: Express wraps the JSON parse error as a 400.
// You can intercept with a 4-arg error middleware (full treatment in ch 04).
app.use((err: unknown, _req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({ error: { code: 'bad_json', message: 'malformed JSON' } });
  }
  next(err);
});

app.post('/json', (req, res) => {
  res.status(201).json({ ok: true, body: req.body });
});

app.listen(3000, () => console.log('http://localhost:3000'));

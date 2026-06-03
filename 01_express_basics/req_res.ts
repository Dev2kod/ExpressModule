/**
 * Inputs and outputs of a handler — req.params / query / body / headers,
 * and res.status / json / set.
 *
 * Run: npx tsx 01_express_basics/req_res.ts
 * Try:
 *   curl "http://localhost:3000/echo/42?sort=asc&tag=red&tag=blue" -H "x-trace: abc"
 *   curl -X POST http://localhost:3000/echo -H "content-type: application/json" -d "{\"hi\":1}"
 */

import express from 'express';

const app = express();
app.use(express.json());

app.get('/echo/:id', (req, res) => {
  // req.params — all strings; you coerce.
  const id = Number(req.params.id);

  // req.query — strings, or arrays of strings if repeated.
  // Example URL: /echo/42?sort=asc&tag=red&tag=blue
  //   req.query.sort === 'asc'
  //   req.query.tag  === ['red', 'blue']

  // req.headers — lowercased keys; values are strings or arrays.
  const trace = req.header('x-trace');

  res
    .status(200)
    .set('X-Server', 'node-tut') // custom response header
    .json({
      params: { id, raw: req.params.id, isInt: Number.isInteger(id) },
      query: req.query,
      trace,
    });
});

app.post('/echo', (req, res) => {
  // req.body — populated by express.json() middleware.
  res.status(201).json({ received: req.body });
});

app.listen(3000, () => console.log('http://localhost:3000'));

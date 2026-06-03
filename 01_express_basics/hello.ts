/**
 * Your first Express app.
 *
 * One endpoint, JSON response.
 *
 * Run: npx tsx 01_express_basics/hello.ts
 * Then open: http://localhost:3000/
 */

import express from 'express';

const app = express();

app.get('/', (_req, res) => {
  res.json({ message: 'Hello, Express!' });
});

const PORT = Number(process.env.PORT ?? 3000);
app.listen(PORT, () => {
  console.log(`Listening on http://localhost:${PORT}`);
});

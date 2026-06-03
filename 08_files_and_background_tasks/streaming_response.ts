/**
 * Streaming a file back — pipeline() handles errors + backpressure.
 *
 * Do NOT `readFile()` a 500MB video and `res.send()` — that buffers the whole
 * thing in memory. Use a stream.
 *
 * Run: npx tsx 08_files_and_background_tasks/streaming_response.ts
 * Try:
 *   curl http://localhost:3000/download/package.json
 *   curl -r 0-100 http://localhost:3000/download/package.json    # range request
 */

import express from 'express';
import { createReadStream, statSync } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { resolve, basename } from 'node:path';

const app = express();

app.get('/download/:name', async (req, res, next) => {
  // Be paranoid: never trust the user's filename; resolve to disk-safe path.
  const safe = basename(req.params.name);
  const path = resolve(process.cwd(), safe);
  try {
    const stat = statSync(path);
    res.setHeader('Content-Type', 'application/octet-stream');
    res.setHeader('Content-Length', String(stat.size));
    res.setHeader('Content-Disposition', `attachment; filename="${safe}"`);
    await pipeline(createReadStream(path), res);
  } catch (e) {
    next(e);
  }
});

app.listen(3000, () => console.log('http://localhost:3000'));

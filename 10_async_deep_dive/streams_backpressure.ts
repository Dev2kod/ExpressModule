/**
 * Streams + backpressure — read a big file, transform, write a smaller one.
 *
 * Always use `pipeline()` from `node:stream/promises`:
 *   - propagates errors (raw .pipe() does not)
 *   - awaits completion
 *   - calls .destroy() on all streams on error
 *
 * Run: npx tsx 10_async_deep_dive/streams_backpressure.ts
 */

import { createReadStream, createWriteStream, writeFileSync, existsSync, statSync } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { Transform } from 'node:stream';

// Generate a fake "input.txt" if it doesn't exist.
if (!existsSync('input.txt')) {
  writeFileSync('input.txt', 'hello world\n'.repeat(10_000));
}

const upper = new Transform({
  transform(chunk: Buffer, _enc, cb) {
    cb(null, Buffer.from(chunk.toString('utf8').toUpperCase()));
  },
});

await pipeline(createReadStream('input.txt'), upper, createWriteStream('output.txt'));

console.log('in :', statSync('input.txt').size, 'bytes');
console.log('out:', statSync('output.txt').size, 'bytes');
console.log('streams done — backpressure handled by Node, errors propagated by pipeline.');

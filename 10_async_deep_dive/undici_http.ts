/**
 * undici — Node's modern, fast HTTP client. Use it for outbound requests.
 *
 * Built-in keep-alive, HTTP/2-style multiplexing for HTTP/1.1, AbortController.
 * `fetch` is now the same engine under the hood — but undici's Agent gives you
 * connection pooling control.
 *
 * Run: npx tsx 10_async_deep_dive/undici_http.ts
 */

import { fetch, Agent, setGlobalDispatcher } from 'undici';

// Reuse connections across requests. Important if you call the same host a lot.
setGlobalDispatcher(new Agent({ keepAliveTimeout: 10_000, keepAliveMaxTimeout: 60_000 }));

// 1. Simple GET
const r1 = await fetch('https://example.com');
console.log('GET example.com ->', r1.status);

// 2. Timeout / cancellation with AbortController
const ac = new AbortController();
setTimeout(() => ac.abort(), 100);
try {
  await fetch('https://httpbin.org/delay/2', { signal: ac.signal });
} catch (e) {
  console.log('aborted:', (e as Error).name);
}

// 3. Streaming response body (don't buffer huge responses)
const r2 = await fetch('https://example.com');
let bytes = 0;
const reader = r2.body!.getReader();
while (true) {
  const { value, done } = await reader.read();
  if (done) break;
  bytes += value.length;
}
console.log('streamed', bytes, 'bytes');

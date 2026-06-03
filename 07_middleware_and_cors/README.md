# 07 — Middleware and CORS

Middleware is Express's superpower. Every request passes through every middleware you've registered, in order. That's how you get CORS, security headers, logging, request IDs, rate limits — without touching a single handler.

## Mental model — the onion

```
request  -> [cors] -> [helmet] -> [body parser] -> [requestId] -> [logger] -> [auth] -> handler
                                                                                          |
response <- [logger writes] <-------------------------------------------------------------+
```

Each middleware can mutate `req` and `res`, short-circuit by sending a response, or call `next()` to pass on.

## Files (in order)

1. `cors_setup.js` — what CORS actually is and how to configure it.
2. `helmet_security.js` — sensible defaults for HTTP security headers.
3. `logging_pino.js` — structured request logs with `pino-http`.
4. `request_id.js` — propagate `X-Request-ID` and put it on every log line.
5. `rate_limit.js` — `express-rate-limit` with a note on Redis-backed multi-instance setups.
6. `custom_middleware.js` — write your own. Adds a `Server-Timing` response header.

## Run them

```powershell
node 07_middleware_and_cors/cors_setup.js
node 07_middleware_and_cors/helmet_security.js
node 07_middleware_and_cors/logging_pino.js
node 07_middleware_and_cors/request_id.js
node 07_middleware_and_cors/rate_limit.js
node 07_middleware_and_cors/custom_middleware.js
```

## Then

- `node 07_middleware_and_cors/exercises.js` once you complete the TODOs.
- Next: `08_files_and_background_tasks/`.

## What CORS actually is

A browser security feature. When JS on `https://app.com` calls `https://api.com`, the browser first sends an `OPTIONS` preflight to check whether `api.com` allows it. The `cors` middleware answers that preflight and adds the right `Access-Control-Allow-*` headers.

CORS has no effect on `curl`, mobile apps, or server-to-server traffic. It is **not** authentication.

## Further reading

- helmet docs: https://helmetjs.github.io/
- MDN CORS: https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS
- pino: https://getpino.io/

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

1. `cors_setup.ts` — what CORS actually is and how to configure it.
2. `helmet_security.ts` — sensible defaults for HTTP security headers.
3. `logging_pino.ts` — structured request logs with `pino-http`.
4. `request_id.ts` — propagate `X-Request-ID` and put it on every log line.
5. `rate_limit.ts` — `express-rate-limit` with a note on Redis-backed multi-instance setups.
6. `custom_middleware.ts` — write your own. Adds a `Server-Timing` response header.

## Run them

```powershell
npx tsx 07_middleware_and_cors/cors_setup.ts
npx tsx 07_middleware_and_cors/helmet_security.ts
npx tsx 07_middleware_and_cors/logging_pino.ts
npx tsx 07_middleware_and_cors/request_id.ts
npx tsx 07_middleware_and_cors/rate_limit.ts
npx tsx 07_middleware_and_cors/custom_middleware.ts
```

## Then

- `npx tsx 07_middleware_and_cors/exercises.ts` once you complete the TODOs.
- Next: `08_files_and_background_tasks/`.

## What CORS actually is

A browser security feature. When JS on `https://app.com` calls `https://api.com`, the browser first sends an `OPTIONS` preflight to check whether `api.com` allows it. The `cors` middleware answers that preflight and adds the right `Access-Control-Allow-*` headers.

CORS has no effect on `curl`, mobile apps, or server-to-server traffic. It is **not** authentication.

## Further reading

- helmet docs: https://helmetjs.github.io/
- MDN CORS: https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS
- pino: https://getpino.io/

# 12 — Advanced Topics

Production essentials. Each file pulls one piece into shape.

## Prerequisites

Make sure your local Postgres and Redis are both running (see `SETUP.md`).

## Files (in order)

1. `settings_env.js` — Zod-validated `Settings` parsed from `process.env` at boot.
2. `pagination.js` — offset vs cursor pagination, with Prisma.
3. `caching_redis.js` — `ioredis` cache-aside with TTL and invalidation.
4. `rate_limit_redis.js` — multi-instance-safe rate limiter backed by Redis.
5. `openapi_zod.js` — generate OpenAPI from Zod schemas; mount Swagger UI.
6. `structured_logging.js` — `pino` JSON logs with request_id and levels.
7. `security_hardening.js` — helmet config deep dive, HSTS, CSP gotchas.

## Run them

```powershell
node 12_advanced_topics/settings_env.js
node 12_advanced_topics/pagination.js
node 12_advanced_topics/caching_redis.js
node 12_advanced_topics/rate_limit_redis.js
node 12_advanced_topics/openapi_zod.js          # open http://localhost:3000/docs
node 12_advanced_topics/structured_logging.js
node 12_advanced_topics/security_hardening.js
```

## Then

- `node 12_advanced_topics/exercises.js` once you complete the TODOs.
- Next: `13_deployment/`.

## Further reading

- ioredis: https://github.com/redis/ioredis
- zod-to-openapi: https://github.com/asteasolutions/zod-to-openapi
- OWASP secure headers: https://owasp.org/www-project-secure-headers/

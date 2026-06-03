# 12 — Advanced Topics

Production essentials. Each file pulls one piece into shape.

## Prerequisites

```powershell
docker compose up -d db redis
```

## Files (in order)

1. `settings_env.ts` — Zod-validated `Settings` parsed from `process.env` at boot.
2. `pagination.ts` — offset vs cursor pagination, with Prisma.
3. `caching_redis.ts` — `ioredis` cache-aside with TTL and invalidation.
4. `rate_limit_redis.ts` — multi-instance-safe rate limiter backed by Redis.
5. `openapi_zod.ts` — generate OpenAPI from Zod schemas; mount Swagger UI.
6. `structured_logging.ts` — `pino` JSON logs with request_id and levels.
7. `security_hardening.ts` — helmet config deep dive, HSTS, CSP gotchas.

## Run them

```powershell
npx tsx 12_advanced_topics/settings_env.ts
npx tsx 12_advanced_topics/pagination.ts
npx tsx 12_advanced_topics/caching_redis.ts
npx tsx 12_advanced_topics/rate_limit_redis.ts
npx tsx 12_advanced_topics/openapi_zod.ts          # open http://localhost:3000/docs
npx tsx 12_advanced_topics/structured_logging.ts
npx tsx 12_advanced_topics/security_hardening.ts
```

## Then

- `npx tsx 12_advanced_topics/exercises.ts` once you complete the TODOs.
- Next: `13_deployment/`.

## Further reading

- ioredis: https://github.com/redis/ioredis
- zod-to-openapi: https://github.com/asteasolutions/zod-to-openapi
- OWASP secure headers: https://owasp.org/www-project-secure-headers/

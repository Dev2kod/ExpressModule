# Capstone — Blog API

A production-shape blog API. Express + JavaScript + Postgres + Prisma + JWT + vitest + GitHub Actions. You grow it across six milestones; M1 ships from clone.

## Stack

- Runtime: Node 22 (ESM JavaScript), run directly with `node` in dev and production — no build step.
- HTTP: Express 4, Zod validation, consistent error envelope.
- DB: Postgres 16, Prisma 5, migrations under `prisma/migrations/`.
- Auth: bcrypt, jsonwebtoken (HS256).
- Logs: pino + pino-http, request_id everywhere.
- Tests: vitest + supertest, real Postgres rolled back per test.
- Ops: pm2 + nginx on a VPS, GitHub Actions CI.

## Milestones

See `MILESTONES.md`. You're starting at M1; markers in code (`TODO(milestone N):`) tell you what to fill next.

| | What ships |
|---|---|
| M1 | health endpoint, `User` migration, vitest passes |
| M2 | register + login + `/auth/me`, requireAuth middleware |
| M3 | Posts CRUD, ownership, cursor pagination |
| M4 | Tags (M:N) + Comments (1:N) |
| M5 | Per-test transaction rollback fixture, coverage ≥ 80%, GitHub Actions CI |
| M6 | Redis rate limit on login, `/metrics`, OpenAPI at `/docs`, README curl recipes |

## Run M1 locally

Create the `blog` role and database in your local Postgres first:

```powershell
psql -U postgres -c "CREATE USER blog WITH PASSWORD 'blog';"
psql -U postgres -c "CREATE DATABASE blog OWNER blog;"
```

Then:

```powershell
cd D:\Dev\NodeExpress\tut\capstone_blog_api
npm install
cp .env.example .env
npx prisma migrate dev
npm run dev
# in another shell:
curl http://localhost:8000/health
```

## Tests

```powershell
npm test
```

M1 has one test: `tests/health.spec.js`. Subsequent milestones add `auth.spec.js`, `posts.spec.js`, `comments.spec.js`.

## Deploy

Run the app under pm2 behind nginx on a VPS (see `13_deployment/`); apply migrations with `npx prisma migrate deploy` on release. The `.github/workflows/ci.yml` (added at M5) runs lint + tests against a Postgres service container on every push.

## File tree

```
capstone_blog_api/
├── README.md
├── MILESTONES.md
├── package.json
├── vitest.config.js
├── .env.example
├── prisma/
│   ├── schema.prisma
│   ├── migrations/20260101000000_init/migration.sql
│   └── seed.js
├── src/
│   ├── index.js                  # entry
│   ├── app.js                    # createApp factory
│   ├── core/{config,security,logger}.js
│   ├── db/client.js
│   ├── middleware/{auth,error,requestId}.js
│   ├── modules/
│   │   ├── health/health.router.js
│   │   ├── auth/                 # M2
│   │   ├── posts/                # M3
│   │   └── comments/             # M4
└── tests/
    ├── setup.js
    ├── helpers.js                # M5
    ├── health.spec.js            # M1
    ├── auth.spec.js              # M2
    ├── posts.spec.js             # M3
    └── comments.spec.js          # M4
```

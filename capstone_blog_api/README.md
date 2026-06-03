# Capstone — Blog API

A production-shape blog API. Express + TypeScript + Postgres + Prisma + JWT + vitest + Docker + GitHub Actions. You grow it across six milestones; M1 ships from clone.

## Stack

- Runtime: Node 22, TypeScript 5, `tsx` in dev, compiled `dist/` in production.
- HTTP: Express 4, Zod validation, consistent error envelope.
- DB: Postgres 16, Prisma 5, migrations under `prisma/migrations/`.
- Auth: bcrypt, jsonwebtoken (HS256).
- Logs: pino + pino-http, request_id everywhere.
- Tests: vitest + supertest, real Postgres rolled back per test.
- Ops: multi-stage Dockerfile, docker-compose for local dev, GitHub Actions CI.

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

```powershell
cd D:\Dev\NodeExpress\tut\capstone_blog_api
cp .env.example .env
docker compose up -d --build
curl http://localhost:8000/health
```

Stop:

```powershell
docker compose down
```

## Run M1 without Docker (dev loop)

```powershell
cd D:\Dev\NodeExpress\tut\capstone_blog_api
npm install
docker compose up -d db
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

M1 has one test: `tests/health.spec.ts`. Subsequent milestones add `auth.spec.ts`, `posts.spec.ts`, `comments.spec.ts`.

## Deploy

The included `Dockerfile` is multi-stage, runs as non-root, applies migrations on boot. The `.github/workflows/ci.yml` (added at M5) runs tests in a Postgres service container and builds the image.

## File tree

```
capstone_blog_api/
├── README.md
├── MILESTONES.md
├── package.json
├── tsconfig.json
├── vitest.config.ts
├── Dockerfile
├── docker-compose.yml
├── .env.example
├── .dockerignore
├── prisma/
│   ├── schema.prisma
│   ├── migrations/20260101000000_init/migration.sql
│   └── seed.ts
├── src/
│   ├── index.ts                  # entry
│   ├── app.ts                    # createApp factory
│   ├── core/{config,security,logger}.ts
│   ├── db/client.ts
│   ├── middleware/{auth,error,requestId}.ts
│   ├── modules/
│   │   ├── health/health.router.ts
│   │   ├── auth/                 # M2
│   │   ├── posts/                # M3
│   │   └── comments/             # M4
│   └── types/express.d.ts
└── tests/
    ├── setup.ts
    ├── helpers.ts                # M5
    ├── health.spec.ts            # M1
    ├── auth.spec.ts              # M2
    ├── posts.spec.ts             # M3
    └── comments.spec.ts          # M4
```

# 05 — Database (Postgres + Prisma)

Persistent storage. Async all the way down. Postgres in Docker. Prisma 5 for the schema, client, and migrations.

## Prerequisites

From the tut root:

```powershell
docker compose up -d db
Copy-Item .env.example .env   # if you haven't already
npm install
npm run prisma:generate
npm run prisma:migrate
```

This creates `User` and `Note` tables in your local Postgres (see `prisma/schema.prisma`).

## Files (in order)

1. `prisma_setup.ts` — what the prisma schema does and how `prisma migrate dev` flows.
2. `client_singleton.ts` — one `PrismaClient` per process — and why dev hot-reload makes that tricky.
3. `models.md` — read the Note + User schema you just migrated.
4. `crud.ts` — create / read / update / delete with Prisma; includes transactions.
5. `demo_app.ts` — an Express app wiring routes to Prisma.
6. `seed.ts` — populate dev data.
7. `migrations_intro.md` — `migrate dev` vs `migrate deploy`, when to reset, the rule of never editing applied migrations.

## Run them

```powershell
npx tsx 05_database_postgres/prisma_setup.ts
npx tsx 05_database_postgres/client_singleton.ts
npx tsx 05_database_postgres/crud.ts
npx tsx 05_database_postgres/demo_app.ts
# in another shell:
curl http://localhost:3000/notes
```

Open Prisma Studio in a browser to inspect tables:

```powershell
npm run prisma:studio
```

## Then

- Fill TODOs in `exercises.ts` (add a `Tag` model with M:N to `Note`). Verify by hand in Prisma Studio.
- Mini-project: **`mini_projects/02_url_shortener/`** — your first real DB-backed app.
- Next: `06_authentication/`.

## Mental model

```
prisma/schema.prisma  →  prisma migrate dev  →  SQL migration files  →  Postgres tables
                                                                     ↓
                                                      prisma generate
                                                                     ↓
                                                       node_modules/@prisma/client
                                                                     ↓
                                              import { PrismaClient } from '@prisma/client'
```

The Prisma Client is **generated** from your schema. Every time you change `schema.prisma`, run `npm run prisma:generate` (or `migrate dev` which generates for you).

## Further reading

- Prisma docs: https://www.prisma.io/docs
- The PostgreSQL docs are great: https://www.postgresql.org/docs/current/

# 05 — Database (Postgres + Prisma)

Persistent storage. Async all the way down. A local Postgres install. Prisma 5 for the schema, client, and migrations.

## Prerequisites

From the tut root:

```powershell
# make sure your local Postgres is running and the node_tut database exists (see SETUP.md)
Copy-Item .env.example .env   # if you haven't already
npm install
npm run prisma:generate
npm run prisma:migrate
```

This creates `User` and `Note` tables in your local Postgres (see `prisma/schema.prisma`).

## Files (in order)

1. `prisma_setup.js` — what the prisma schema does and how `prisma migrate dev` flows.
2. `client_singleton.js` — one `PrismaClient` per process — and why dev hot-reload makes that tricky.
3. `models.md` — read the Note + User schema you just migrated.
4. `crud.js` — create / read / update / delete with Prisma; includes transactions.
5. `demo_app.js` — an Express app wiring routes to Prisma.
6. `seed.js` — populate dev data.
7. `migrations_intro.md` — `migrate dev` vs `migrate deploy`, when to reset, the rule of never editing applied migrations.

## Run them

```powershell
node 05_database_postgres/prisma_setup.js
node 05_database_postgres/client_singleton.js
node 05_database_postgres/crud.js
node 05_database_postgres/demo_app.js
# in another shell:
curl http://localhost:3000/notes
```

Open Prisma Studio in a browser to inspect tables:

```powershell
npm run prisma:studio
```

## Then

- Fill TODOs in `exercises.js` (add a `Tag` model with M:N to `Note`). Verify by hand in Prisma Studio.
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

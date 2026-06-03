# Node.js + Express + TypeScript Tutorial

A self-contained Node/Express curriculum on your laptop. Beginner → advanced, end goal: ship a typed, validated, JWT-secured Express + Prisma API with tests, Docker, and CI.

Sister curriculum to `D:\Dev\Fastapi\tut\`. Same teaching loop, native idioms.

## How to use this guide

1. Read the chapter `README.md`.
2. Run the lesson files in the order the README lists. Each file opens with the exact command to run it.
3. Open `exercises.ts` and fill the `// TODO:` markers until `npx tsx <chapter>/exercises.ts` prints `All exercises passed.`
4. Diff your work against `solutions.ts`. The solutions are clean, not annotated — you learn by reading.
5. After certain chapters, ship a `mini_projects/` project.
6. Capstone (`capstone_blog_api/`) grows across six milestones.

**Rule of thumb:** if you didn't type it, you didn't learn it.

## Modules

| # | Folder | What you learn |
|---|---|---|
| 00 | `00_prerequisites/` | TS, modern JS, async/await, Node runtime |
| 01 | `01_express_basics/` | `express()`, routes, req/res, JSON, Zod validation |
| 02 | `02_routing_and_structure/` | `Router`, modular layout, controllers |
| 03 | `03_dependency_injection/` | factory pattern, `app.locals`, tsyringe |
| 04 | `04_error_handling/` | error middleware, async wrapper, consistent envelope |
| 05 | `05_database_postgres/` | Prisma schema, migrations, async CRUD |
| 06 | `06_authentication/` | bcrypt, JWT, `requireAuth`, RBAC |
| 07 | `07_middleware_and_cors/` | cors, helmet, pino, request-id, rate limit |
| 08 | `08_files_and_background_tasks/` | multer uploads, signed URLs, BullMQ |
| 09 | `09_testing/` | vitest + supertest, test DB strategy |
| 10 | `10_async_deep_dive/` | event loop, streams, concurrency, workers |
| 11 | `11_websockets/` | `ws`, socket.io, rooms, auth on upgrade |
| 12 | `12_advanced_topics/` | settings, pagination, Redis caching, OpenAPI |
| 13 | `13_deployment/` | Docker, nginx, pm2, GitHub Actions |

Then `mini_projects/` (5 small applied apps) and `capstone_blog_api/` (full blog API in 6 milestones).

## Setup

See `SETUP.md`. TL;DR:

```powershell
cd D:\Dev\NodeExpress\tut
npm install
docker compose up -d db redis
Copy-Item .env.example .env
npx tsx 01_express_basics/hello.ts
```

Open `http://localhost:3000/` — first endpoint should respond.

## What you'll be able to do at the end

- Design typed Express APIs with Zod request validation and consistent error envelopes.
- Model relational data with Prisma, write migrations, seed dev data.
- Ship register/login with bcrypt + JWT, protect routes with middleware, do RBAC.
- Write vitest + supertest suites that talk to a real Postgres test database.
- Containerize with multi-stage Docker, deploy behind nginx, run on GitHub Actions CI.
- Reason about the event loop, streams, backpressure, and when async stops helping.

## Pacing

See `ROADMAP.md` for a 12-week default (compressible to 4 weeks).

## Cheat sheet

`CHEATSHEET.md` is a one-pager you'll keep open while coding.

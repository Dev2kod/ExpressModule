# Roadmap

12-week default. Compress to 4 weeks if you already know JS; stretch to 6 months if you're brand new to backend.

## Week 1 — Foundations

- `00_prerequisites/` — all four files + exercises.
- `01_express_basics/` — all six lesson files + exercises.
- **Checkpoint:** you can write a typed Express route with Zod validation and return proper status codes.

## Week 2 — Structure

- `02_routing_and_structure/` + exercises.
- **Mini-project 01: `01_todo_api/`** — in-memory CRUD, no DB. Start in `starter/`, finish, compare with `reference/`.
- **Checkpoint:** your routes live in `routers/`, your app has a `createApp()` factory.

## Week 3 — Errors and DI

- `03_dependency_injection/` + exercises.
- `04_error_handling/` + exercises.
- **Checkpoint:** every error in your app exits through one middleware in a consistent envelope.

## Week 4 — The database

- `05_database_postgres/` + exercises.
- **Mini-project 02: `02_url_shortener/`** — Prisma + Postgres, redirect endpoint, click counter.
- **Checkpoint:** you can write a Prisma migration and recover from a botched one.

## Week 5–6 — Auth, middleware, files

- `06_authentication/` + exercises.
- `07_middleware_and_cors/` + exercises.
- **Mini-project 03: `03_notes_api_with_auth/`** — per-user notes with ownership rules.
- `08_files_and_background_tasks/` + exercises.
- **Mini-project 04: `04_file_upload_service/`** — multipart uploads + BullMQ scan job.
- **Checkpoint:** you can ship a JWT-secured, file-handling API and explain why each middleware exists.

## Week 7 — Testing

- `09_testing/` + exercises.
- Go back and add tests to mini-projects 01–03.
- **Checkpoint:** `npm test` runs against a real Postgres test DB and rolls back per test.

## Week 8 — Async fluency

- `10_async_deep_dive/` + exercises.
- **Checkpoint:** you can explain when async helps vs hurts, and use streams with backpressure.

## Week 9 — Real-time

- `11_websockets/` + exercises.
- **Mini-project 05: `05_realtime_notifications/`** — REST publish + WebSocket subscribe.
- **Checkpoint:** your WS chat survives reconnects and authenticates on upgrade.

## Week 10 — Production-ready

- `12_advanced_topics/` + exercises.
- **Checkpoint:** your API has env validation, structured logs, Redis cache, and `/docs`.

## Week 11 — Ship it

- `13_deployment/` — read all notes, build the example Dockerfile, write a CI workflow.
- **Checkpoint:** a green CI run builds and pushes an image.

## Week 12 — Capstone

- `capstone_blog_api/` — six milestones, but M1 is already shipped. Do M2 → M6 in order.
- **Checkpoint:** M6 done = production-shape API with CI, coverage ≥ 80%, OpenAPI at `/docs`.

## Compressed track (4 weeks)

- **Week 1:** chapters 00–04 + mini-project 01.
- **Week 2:** chapters 05–07 + mini-projects 02–03.
- **Week 3:** chapters 08–11 + mini-projects 04–05.
- **Week 4:** chapters 12–13 + capstone M1–M6.

You skip nothing — you read READMEs faster and write less filler code.

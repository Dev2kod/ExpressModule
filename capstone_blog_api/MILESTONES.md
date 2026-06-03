# Milestones

Each milestone is a small, shippable increment. M1 is already done — clone, build, tests pass. M2 → M6 are guided by `TODO(milestone N):` markers in the code.

## M1 — Skeleton (shipped)

- [x] `docker compose up --build` boots api + postgres
- [x] `GET /health` returns `{status:"ok"}`
- [x] Init migration creates `User` table
- [x] `npm test` passes (health spec only)
- [x] Logger emits JSON with request_id
- [x] Consistent error envelope

## M2 — Users + Auth

- [ ] `POST /auth/register { email, password }` → 201 `{ id, email }`; 409 on duplicate
- [ ] `POST /auth/login    { email, password }` → 200 `{ token }`; 401 on bad creds
- [ ] `GET /auth/me` (Bearer required) → 200 `{ id, email }`
- [ ] `requireAuth` middleware in `src/middleware/auth.ts`
- [ ] Email is unique at the DB level (already in schema)
- [ ] Add `tests/auth.spec.ts` round-trip: register → login → /me

## M3 — Posts CRUD + ownership + pagination

- [ ] Add `Post` model + migration (`title`, `body`, `authorId`, `createdAt`, indexes)
- [ ] `POST /posts` (auth, owner = req.user.id) → 201
- [ ] `GET /posts?cursor=&limit=` cursor pagination
- [ ] `GET /posts/:id` → 200 / 404
- [ ] `PATCH /posts/:id` → 200 if owner else 403
- [ ] `DELETE /posts/:id` → 204 if owner else 403
- [ ] `tests/posts.spec.ts` includes a 403 for non-owner edit

## M4 — Tags + Comments

- [ ] `Tag` (M:N via implicit join in Prisma)
- [ ] `Comment` (1:N to Post and User)
- [ ] `POST /posts` accepts `tags: string[]` (connectOrCreate)
- [ ] `GET /posts?tag=...` filters by tag
- [ ] `POST /posts/:id/comments` (auth)
- [ ] `GET /posts/:id/comments` paginated
- [ ] Migration named `add_tags_and_comments`
- [ ] `tests/comments.spec.ts`

## M5 — Tests + CI

- [ ] Per-test transaction rollback in `tests/setup.ts`
- [ ] `authClient(app)` fixture in `tests/helpers.ts`
- [ ] Coverage ≥ 80% (`npm run test:cov`)
- [ ] `.github/workflows/ci.yml` runs lint + tests against a Postgres service container

## M6 — Polish

- [ ] Redis-backed rate limit on `POST /auth/login` (5 / min / IP)
- [ ] Request-id on every log line
- [ ] `GET /metrics` via `prom-client`
- [ ] OpenAPI at `/docs` via `zod-to-openapi`
- [ ] README curl recipes for register → login → publish → comment → delete
- [ ] Production Dockerfile validated (`docker build`, run, hit `/health`)

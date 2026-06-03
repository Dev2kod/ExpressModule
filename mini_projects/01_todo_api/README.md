# Mini-project 01 — Todo API

In-memory CRUD. No database. Apply the structure from ch 02 and the validation + error handling from ch 04.

## Acceptance criteria

- `GET    /todos`                  — list all
- `POST   /todos`     `{title}`    — 201 + the new todo
- `GET    /todos/:id`              — get one or 404
- `PATCH  /todos/:id` `{title?, done?}` — partial update or 404
- `DELETE /todos/:id`              — 204 or 404
- `POST   /todos/:id/complete`     — set `done=true`, return updated
- `GET    /health`                 — `{status:"ok"}`
- Every error response is shaped `{ error: { code, message } }` (or with `issues` for validation).
- Validation via Zod: 422 with issues.
- One central error middleware.

## Run

```powershell
cd starter
npm install
npm run dev
# in another shell:
curl http://localhost:3000/health
curl -X POST http://localhost:3000/todos -H "content-type: application/json" -d "{\"title\":\"buy milk\"}"
curl http://localhost:3000/todos
```

## When you're done

Diff your `starter/src/` against `reference/src/`. Ask:

- Did you split the app into a `createApp()` factory?
- Are your handlers small? Do they delegate to a `todos` service or store?
- Is your error envelope consistent?
- Did you write a `ValidationError` and a `NotFoundError` class?

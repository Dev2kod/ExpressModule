# 01 — Express Basics

Your first Express app, and the building blocks of every route you'll ever write: routing, req/res, JSON parsing, status codes, validation.

> Note on file names: lesson files use plain names (not `01_xxx.ts`). The README's numbered list is the canonical order — work through them top to bottom.

## Files (in order)

1. `hello.ts` — your first server, `GET /`, JSON response.
2. `routing.ts` — `app.get/post/patch/delete`, route params `/items/:id`.
3. `req_res.ts` — reading params, query, body, headers; setting status and headers.
4. `json_parsing.ts` — `express.json()` middleware, body size limits, malformed bodies.
5. `status_codes.ts` — `201`, `204`, `409` and when to use each.
6. `validation.ts` — Zod schemas for body/params/query, `422` on failure.

## Run them

```powershell
cd 01_express_basics
npx tsx hello.ts
# stop with Ctrl+C, then next file:
npx tsx routing.ts
# ...etc
```

Open `http://localhost:3000/` in your browser for each one. Use `curl` (or Postman / Bruno) to hit non-GET routes.

## Then

- `npx tsx 01_express_basics/exercises.ts` — should print `All exercises passed.` once you fill the TODOs.
- `solutions.ts` — reference.
- Next: `02_routing_and_structure/`.

## What "manual" means in Express

When you write:

```ts
app.get('/items/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: 'bad id' });
  res.json({ id });
});
```

You write all of that yourself. Express doesn't:

- coerce params (you call `Number(...)`),
- validate body shapes (you reach for Zod),
- generate OpenAPI docs (you wire `zod-to-openapi` in chapter 12),
- pick a status code (you set it).

That's the trade: less magic than FastAPI, more control, more boilerplate. Most of the chapters that follow are about taming that boilerplate.

## Further reading

- Express docs: https://expressjs.com/en/4x/api.html
- Zod: https://zod.dev

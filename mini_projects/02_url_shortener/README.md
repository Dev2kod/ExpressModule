# Mini-project 02 — URL Shortener

A real DB-backed app. Postgres + Prisma. Click counter. Reusable short codes.

## Acceptance criteria

- `POST /shorten { url }` → `201 { code, shortUrl }`
- `GET  /:code`           → `302` redirect to the original URL, increment click count
- `GET  /:code/stats`     → `200 { url, clicks, createdAt }`
- `GET  /health`          → `200 { status: "ok" }`
- 422 if `url` is not a valid URL.
- 404 on unknown code.
- Codes are 6–8 alphanumeric chars, generated server-side, unique.
- Migration applied via Prisma.

## Run (the reference)

```powershell
cd reference
npm install
docker compose -f ../../../docker-compose.yml up -d db   # from monorepo root
cp ../../../.env.example .env
npx prisma migrate dev
npm run dev
```

Then:

```powershell
curl -X POST http://localhost:3000/shorten -H "content-type: application/json" -d "{\"url\":\"https://example.com\"}"
# response: { "code": "ab12cd", "shortUrl": "http://localhost:3000/ab12cd" }
curl -I http://localhost:3000/ab12cd
curl http://localhost:3000/ab12cd/stats
```

## Build your own first

`starter/` has only this README. Design your own schema, your own code-generation strategy. Then check `reference/` to compare.

## When you're done

- Did you handle the (rare) collision case when generating a short code?
- Did you index the `code` column for fast lookups?
- Did you write a Zod schema for the URL and let it reject malformed input?
- Did you keep the redirect handler small — fetch row, increment, redirect?

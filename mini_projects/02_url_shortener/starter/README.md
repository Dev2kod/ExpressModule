# 02 URL Shortener — starter

This `starter/` ships intentionally empty.

Build it from scratch using the spec in `../README.md`. Pick your file layout, pick your code-generation strategy, pick how you handle collisions. Then compare with `../reference/`.

Suggested files:

- `package.json`, `tsconfig.json` — extend `../../../tsconfig.base.json`
- `prisma/schema.prisma`
- `src/index.ts`
- `src/app.ts`
- `src/db.ts`
- `src/routes/shorten.ts`
- `src/routes/redirect.ts`
- `src/routes/stats.ts`
- `src/codeGen.ts`

Run:

```powershell
npm install
npx prisma migrate dev
npm run dev
```

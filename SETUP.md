# Setup

## Prerequisites

- **Node.js 22 LTS.** Check with `node -v`. Install via [fnm](https://github.com/Schniz/fnm) or [volta](https://volta.sh/) or the official installer.
- **npm 10+** (ships with Node 22).
- **Docker Desktop** — for Postgres and Redis. `docker --version`.
- **A code editor** — VS Code recommended. Install the *TypeScript* + *ESLint* + *Prisma* extensions.

## Install

```powershell
cd D:\Dev\NodeExpress\tut
npm install
```

This installs everything every chapter needs at the workspace root: `express`, `zod`, `@prisma/client`, `jsonwebtoken`, `bcrypt`, `cors`, `helmet`, `pino`, plus dev tools `typescript`, `tsx`, `vitest`, `supertest`, `prisma`, `eslint`, `prettier`.

## Start the services

```powershell
docker compose up -d db redis
docker compose ps
```

Both should show `healthy`. Postgres listens on `5432`, Redis on `6379`.

## Env file

```powershell
Copy-Item .env.example .env
```

Open `.env` and rotate `JWT_SECRET`:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Paste the output as the new `JWT_SECRET` value.

## Smoke test

```powershell
npx tsx 01_express_basics/hello.ts
```

In another terminal:

```powershell
curl http://localhost:3000/
```

You should see `{"message":"Hello, Express!"}`. Stop the server with `Ctrl+C`.

## When you reach chapter 05

```powershell
npm run prisma:migrate
npm run prisma:studio
```

Prisma Studio opens at `http://localhost:5555` — you'll see the tables.

## Troubleshooting

- **`Cannot find module 'tsx'`** — run `npm install` from the tut root, not from a chapter folder.
- **Port 3000 already in use** — set `PORT=3001` in `.env`, or stop whatever's holding the port (`netstat -ano | findstr :3000`).
- **`docker compose` says service unhealthy** — `docker compose logs db` and look at the error. Usually a stale data volume; `docker compose down -v` resets it (destroys data).
- **Prisma errors about `DATABASE_URL`** — make sure `.env` exists and the database service is running.
- **`tsx` ESM errors on Windows** — use PowerShell, not cmd.exe. If using Git Bash, paths need forward slashes.

## Done

Head to `00_prerequisites/README.md`.

# Setup

## Prerequisites

- **Node.js 22 LTS.** Check with `node -v`. Install via [fnm](https://github.com/Schniz/fnm) or [volta](https://volta.sh/) or the official installer.
- **npm 10+** (ships with Node 22).
- **Postgres 16** — install the Windows installer from [postgresql.org](https://www.postgresql.org/download/windows/). During install, set a password for the `postgres` user. Check with `psql --version`.
- **Redis** — only needed from chapter 08 onward. On Windows, install [Memurai](https://www.memurai.com/) (a native Redis-compatible server) or run Redis inside WSL. Check with `redis-cli --version`.
- **A code editor** — VS Code recommended. Install the *ESLint* + *Prisma* extensions.

## Install

```powershell
cd D:\Dev\NodeExpress\tut
npm install
```

This installs everything every chapter needs at the workspace root: `express`, `zod`, `@prisma/client`, `jsonwebtoken`, `bcrypt`, `cors`, `helmet`, `pino`, plus dev tools `vitest`, `supertest`, `prisma`, `eslint`, `prettier`.

## Start the services

Make sure your local Postgres is running, then create the database this curriculum uses:

```powershell
psql -U postgres -c "CREATE DATABASE node_tut;"
```

Postgres listens on `5432`. Redis (needed from chapter 08) listens on `6379` — confirm it's up with:

```powershell
redis-cli ping   # should print PONG
```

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
node 01_express_basics/hello.js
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

- **`Cannot find module`** — run `npm install` from the tut root, not from a chapter folder.
- **Port 3000 already in use** — set `PORT=3001` in `.env`, or stop whatever's holding the port (`netstat -ano | findstr :3000`).
- **Can't connect to Postgres** — confirm the service is running (Windows: check the `postgresql-x64-16` service), that you created the `node_tut` database, and that the user/password in `DATABASE_URL` match your install.
- **Prisma errors about `DATABASE_URL`** — make sure `.env` exists and Postgres is running.
- **ESM errors on Windows** — use PowerShell, not cmd.exe. If using Git Bash, paths need forward slashes.

## Done

Head to `00_prerequisites/README.md`.

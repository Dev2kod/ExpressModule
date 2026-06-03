# 13 — Deployment

Take your app from `node src/index.js` on your laptop to something that survives a server reboot, scales across CPU cores, sits behind TLS, and has a CI pipeline.

This folder is **examples + concept notes**, not runnable code. Read them, copy what fits, modify before committing.

## Files

- `nginx.conf.example` — reverse proxy with TLS termination and WebSocket upgrade pass-through.
- `pm2.config.cjs` — process manager + cluster mode.
- `github_actions.example.yml` — CI: lint → test (matrix Node 20/22).
- `notes/03_nginx.md` — what nginx buys you and what it doesn't.
- `notes/04_ci_cd.md` — practical pipeline shape.
- `notes/05_observability.md` — logs, metrics, traces.

These are *examples*. They're commented and ready to copy into your project. Don't drop them into the repo root unmodified — read first.

## The deploy you should target first

A single VPS (Hetzner, DigitalOcean, etc.) running:

- `nginx` for TLS + reverse proxy
- your api under `pm2` (cluster mode, restarts on crash and reboot)
- Postgres and Redis installed on the box (or a managed instance)
- GitHub Actions running lint + tests on every push
- A short deploy script on the server: `git pull && npm ci && npx prisma migrate deploy && pm2 reload api`

That's enough for the first year of any project. Worry about Kubernetes / autoscaling when you have actual traffic.

## Then

- Capstone (`capstone_blog_api/`) — apply the production shape to the blog API.

## Further reading

- "12-factor app": https://12factor.net/
- pm2 deployment guide: https://pm2.keymetrics.io/docs/usage/deployment/

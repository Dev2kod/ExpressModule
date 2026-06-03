# 13 — Deployment

Take your app from `npx tsx` to something that survives a server reboot, scales across CPU cores, sits behind TLS, and has a CI pipeline.

This folder is **examples + concept notes**, not runnable code. Read them, copy what fits, modify before committing.

## Files

- `Dockerfile.example` — multi-stage build for a Node/TS app.
- `docker-compose.example.yml` — api + db + redis with healthchecks.
- `nginx.conf.example` — reverse proxy with TLS termination and WebSocket upgrade pass-through.
- `pm2.config.cjs` — process manager + cluster mode.
- `github_actions.example.yml` — CI: lint → test (matrix Node 20/22) → build & push image.
- `notes/01_node_in_docker.md` — slim images, non-root, why `npm ci`.
- `notes/02_image_layers.md` — cache-friendly Dockerfile ordering.
- `notes/03_nginx.md` — what nginx buys you and what it doesn't.
- `notes/04_ci_cd.md` — practical pipeline shape.
- `notes/05_observability.md` — logs, metrics, traces.

These are *examples*. They're commented and ready to copy into your project. Don't drop them into the repo root unmodified — read first.

## The deploy you should target first

A single VPS (Hetzner, DigitalOcean, etc.) running:

- `nginx` for TLS + reverse proxy
- `docker compose up -d` with your api + Postgres + Redis
- GitHub Actions building images and pushing to a registry
- A 5-line shell script on the server that pulls + restarts

That's enough for the first year of any project. Worry about Kubernetes / autoscaling when you have actual traffic.

## Then

- Capstone (`capstone_blog_api/`) — apply the production shape to the blog API.

## Further reading

- "12-factor app": https://12factor.net/
- Snyk Node Docker best practices: https://snyk.io/blog/10-best-practices-to-containerize-nodejs-web-applications-with-docker/

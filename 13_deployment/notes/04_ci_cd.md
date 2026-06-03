# CI / CD

The two phases:

1. **CI** — every push: lint, type-check, test. Fast, blocks merging.
2. **CD** — only on main / tags: build image, push, deploy.

## What to test in CI

- Lint (`eslint`)
- Type-check (`tsc --noEmit`)
- Unit tests against in-memory deps (vitest)
- Integration tests against a real Postgres (GitHub service container)
- Smoke test against the built artifact (start the server, hit `/health`)

## Matrix builds

Test against the Node versions you care about:

```yaml
strategy:
  matrix:
    node-version: ['20.x', '22.x']
```

## Caching `node_modules`

`actions/setup-node@v4` with `cache: 'npm'` does the right thing. Don't `actions/cache` `node_modules` directly — caching the tarball cache is faster and avoids platform-mismatch bugs.

## Build once, deploy many

Build the image in CI. Tag it with the commit SHA. Deploy that SHA to staging, then to production. **Never** rebuild for prod — you risk shipping different code.

## Migrations on deploy

Two strategies:

- **Run in container start command** — simple, but bad if multiple instances race.
- **Run as a Kubernetes Job / one-shot step before rolling forward** — safer.

For a single-VPS deploy:

```dockerfile
CMD ["sh", "-c", "npx prisma migrate deploy && node dist/index.js"]
```

For a multi-instance deploy, run `migrate deploy` once before scaling up:

```bash
docker compose run --rm api npx prisma migrate deploy
docker compose up -d
```

## Rollback plan

You need one. Easiest: keep the previous image tag pinned, deploy by changing one line. Migrations don't auto-rollback — write fix-forward migrations.

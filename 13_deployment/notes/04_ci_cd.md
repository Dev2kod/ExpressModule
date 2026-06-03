# CI / CD

The two phases:

1. **CI** — every push: lint, test. Fast, blocks merging.
2. **CD** — only on main / tags: deploy the new code to the server.

## What to test in CI

- Lint (`eslint`)
- Unit tests against in-memory deps (vitest)
- Integration tests against a real Postgres (GitHub service container)
- Smoke test: start the server, hit `/health`

## Matrix builds

Test against the Node versions you care about:

```yaml
strategy:
  matrix:
    node-version: ['20.x', '22.x']
```

## Caching `node_modules`

`actions/setup-node@v4` with `cache: 'npm'` does the right thing. Don't `actions/cache` `node_modules` directly — caching the tarball cache is faster and avoids platform-mismatch bugs.

## Deploy the same commit you tested

This is a no-build Node app, so there's no image to produce — you deploy source. Deploy by checking out a specific commit SHA (or tag), not "whatever's on main right now," so the code running in prod is exactly what CI was green on. A simple server-side deploy script:

```bash
git fetch --all && git checkout "$SHA"
npm ci
npx prisma migrate deploy
pm2 reload api
```

## Migrations on deploy

Run `npx prisma migrate deploy` once per release, **before** reloading the app, so the new code never sees an old schema. With pm2 cluster mode all workers reload together after the migration, so there's no window where some workers run against the wrong schema.

## Rollback plan

You need one. Easiest: keep the previous commit SHA handy and re-run the deploy script against it. Migrations don't auto-rollback — write fix-forward migrations.

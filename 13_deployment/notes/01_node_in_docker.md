# Node in Docker

## Base image

- `node:22-alpine` for size, `node:22-slim` for glibc compatibility (some native modules — sharp, canvas — fight Alpine's musl).
- Pin a major version. `node:lts` is a moving target.

## Non-root

The official images ship a `node` user. Use it:

```dockerfile
USER node
```

If you write files, `--chown=node:node` on COPY.

## `npm ci` vs `npm install`

In Dockerfiles, **always** `npm ci`:
- Reads `package-lock.json` only — fails if it's out of date.
- Deletes `node_modules` before installing — deterministic.
- ~2x faster than `install`.

## Dev dependencies

Two patterns:

1. **Build stage installs everything, prod stage installs `--omit=dev`** — duplicates work, two installs.
2. **Build stage installs everything, then `npm prune --omit=dev`** — single install, one prune.

The example Dockerfile uses option 2.

## Health check

`HEALTHCHECK CMD wget -qO- http://localhost:3000/health || exit 1`

Alpine ships `wget`. The slim images don't — add `curl` or use Node:

```dockerfile
HEALTHCHECK CMD node -e "require('http').get('http://localhost:3000/health', r => process.exit(r.statusCode === 200 ? 0 : 1)).on('error', () => process.exit(1))"
```

## Image size

A typical Node/Express app should fit under 200MB:
- `node:22-alpine` is ~60MB.
- Your `node_modules` (prod only) is usually 50–100MB.
- Your code (dist) is small.

If your image is 800MB, something is wrong (left dev deps in, copied test fixtures, etc.).

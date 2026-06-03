# Image layers

Each `RUN`, `COPY`, and `ADD` adds a layer. Docker caches layers; if a layer's inputs haven't changed, it's reused. Order your Dockerfile so the layer that changes most often is **last**.

## Wrong (slow):

```dockerfile
COPY . .
RUN npm ci
RUN npm run build
```

Every code change busts the `npm ci` cache.

## Right:

```dockerfile
COPY package*.json ./
RUN npm ci
COPY tsconfig*.json prisma ./
RUN npx prisma generate
COPY src ./src
RUN npm run build
```

Now editing TypeScript code only rebuilds the last two layers.

## Cache mounts

BuildKit lets you mount caches that survive builds:

```dockerfile
# syntax=docker/dockerfile:1.7
RUN --mount=type=cache,target=/root/.npm npm ci
```

`npm ci` reuses cached tarballs, big win on CI runners that don't persist `~/.npm`.

## Multi-platform

If you build on Mac (arm64) but deploy on Linux (amd64), `docker buildx build --platform linux/amd64,linux/arm64`. Costs ~2x build time; the registry stores a manifest with both.

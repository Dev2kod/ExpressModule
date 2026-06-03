# Mini-project 04 — File Upload Service

Accept multipart uploads, queue a virus scan job, expose signed download URLs.

## Acceptance criteria

- `POST /uploads` — multipart form, field name `file`.
  - 422 if no file, wrong MIME (png/jpeg/pdf only), or > 5MB.
  - 201 `{ id, status: "queued" }`. The job runs in the background (BullMQ).
- `GET /uploads/:id` — `{ id, status, sizeBytes, mime, scannedAt? }`.
- `POST /uploads/:id/download` — `{ url, expiresAt }` (HMAC-signed URL).
- `GET /d/:id?exp=...&sig=...` — streams the file with `Content-Disposition`. 403 if signature bad, 410 if expired.
- `GET /health`.

## Background job

- `scan` queue (BullMQ) consumes `{ uploadId }` jobs.
- The "scan" is fake — sleeps 200ms, marks `status = "clean"`. Set `attempts: 3` with exponential backoff.

## Storage

Store files on disk under `./uploads/`. Real apps stream to S3; same multer API.

## Suggested deps

`express zod multer bullmq ioredis`, dev: `tsx vitest supertest @types/multer`.

## Run

```powershell
docker compose -f ../../docker-compose.yml up -d redis
npm install
tsx watch src/index.ts
```

## When you're done

- Did you separate the HTTP "I accepted your upload" path from the worker that actually does the scan?
- Did you make the signed URL include the upload id (not the filename)? Filenames leak.
- Did you stream the download instead of `readFile + send`?

# 08 — Files and Background Tasks

Two related concerns: handling user-uploaded files, and offloading slow work so HTTP handlers stay fast.

## Files (in order)

1. `multer_upload.js` — single + multi-file uploads, MIME and size limits.
2. `streaming_response.js` — stream a file back with `pipeline`; range requests; backpressure.
3. `signed_urls.js` — HMAC-signed URLs with expiry; share without auth.
4. `inprocess_queue.js` — toy queue with `EventEmitter`. See the limits.
5. `bullmq_intro.js` — real queue: producer + worker, retries, scheduled jobs. Needs Redis.

## Run them

```powershell
# Redis is needed for bullmq_intro — make sure your local Redis is running (redis-cli ping)

node 08_files_and_background_tasks/multer_upload.js
node 08_files_and_background_tasks/streaming_response.js
node 08_files_and_background_tasks/signed_urls.js
node 08_files_and_background_tasks/inprocess_queue.js
node 08_files_and_background_tasks/bullmq_intro.js
```

## Then

- `node 08_files_and_background_tasks/exercises.js` once you complete the TODOs.
- Mini-project: **`mini_projects/04_file_upload_service/`** — uploads + scan job + signed download URLs.
- Next: `09_testing/`.

## In-process queue vs real queue

| | In-process (`EventEmitter`) | Real (BullMQ + Redis) |
|---|---|---|
| Survives process restart | No | Yes |
| Retries on failure | DIY | Built in |
| Multiple workers across machines | No | Yes |
| Schedule "in 5 minutes" | DIY | Built in |
| Setup cost | None | Redis container |

Use in-process for things that are nice-to-have and idempotent (e.g., "warm the cache for this user"). Use a real queue for anything you'd be upset to lose.

## Further reading

- multer: https://github.com/expressjs/multer
- BullMQ docs: https://docs.bullmq.io/
- Node streams: https://nodejs.org/api/stream.html

# 10 — Async deep dive

The rule: **async is for I/O, not CPU.** Memorize it. Most performance bugs in Node come from violating it.

## Files (in order)

1. `event_loop.js` — `setImmediate` vs `setTimeout(0)` vs `process.nextTick` vs `queueMicrotask`.
2. `promises_concurrency.js` — `Promise.all` vs `allSettled`, bounded concurrency, `p-limit` pattern by hand.
3. `streams_backpressure.js` — pipe vs `pipeline`, why one leaks errors.
4. `async_iterators.js` — `for await...of`, generator-driven pagination.
5. `worker_threads_intro.js` — when async helps, and when you need a separate thread.
6. `undici_http.js` — outbound HTTP with `undici.fetch`, keep-alive agent, AbortController.

## Run them

```powershell
node 10_async_deep_dive/event_loop.js
node 10_async_deep_dive/promises_concurrency.js
node 10_async_deep_dive/streams_backpressure.js
node 10_async_deep_dive/async_iterators.js
node 10_async_deep_dive/worker_threads_intro.js
node 10_async_deep_dive/undici_http.js
```

## Then

- `node 10_async_deep_dive/exercises.js` once you complete the TODOs.
- Next: `11_websockets/`.

## Async cheat-table

| Situation | Use |
|---|---|
| Fetch from DB / disk / network | `await` |
| Many independent fetches | `Promise.all` |
| Many fetches, some allowed to fail | `Promise.allSettled` |
| Lots of fetches, want to limit concurrency | bounded helper or `p-limit` |
| Stream a big file through | `pipeline()` |
| Iterate paged API | async generator + `for await` |
| Heavy CPU (hashing, image work) | `worker_threads` |
| Outbound HTTP | `undici` with a keep-alive agent |

## Further reading

- "Don't block the event loop" — Node docs: https://nodejs.org/en/docs/guides/dont-block-the-event-loop
- "Backpressure in streams": https://nodejs.org/en/docs/guides/backpressuring-in-streams

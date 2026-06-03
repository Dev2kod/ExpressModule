# 10 — Async deep dive

The rule: **async is for I/O, not CPU.** Memorize it. Most performance bugs in Node come from violating it.

## Files (in order)

1. `event_loop.ts` — `setImmediate` vs `setTimeout(0)` vs `process.nextTick` vs `queueMicrotask`.
2. `promises_concurrency.ts` — `Promise.all` vs `allSettled`, bounded concurrency, `p-limit` pattern by hand.
3. `streams_backpressure.ts` — pipe vs `pipeline`, why one leaks errors.
4. `async_iterators.ts` — `for await...of`, generator-driven pagination.
5. `worker_threads_intro.ts` — when async helps, and when you need a separate thread.
6. `undici_http.ts` — outbound HTTP with `undici.fetch`, keep-alive agent, AbortController.

## Run them

```powershell
npx tsx 10_async_deep_dive/event_loop.ts
npx tsx 10_async_deep_dive/promises_concurrency.ts
npx tsx 10_async_deep_dive/streams_backpressure.ts
npx tsx 10_async_deep_dive/async_iterators.ts
npx tsx 10_async_deep_dive/worker_threads_intro.ts
npx tsx 10_async_deep_dive/undici_http.ts
```

## Then

- `npx tsx 10_async_deep_dive/exercises.ts` once you complete the TODOs.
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

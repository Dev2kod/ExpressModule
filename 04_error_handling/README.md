# 04 — Error Handling

A 500 with no body is a leak. Every error your API returns should have a consistent shape, a meaningful status code, and a path through one central middleware.

## Files (in order)

1. `error_middleware.ts` — the 4-argument signature `(err, req, res, next)` and where it goes in the stack.
2. `async_wrapper.ts` — Express 4 doesn't catch async errors. Wrap your handlers.
3. `custom_errors.ts` — `AppError` base class with HTTP status mapping.
4. `validation_errors.ts` — turn Zod issues into a clean 422 envelope.
5. `consistent_envelope.ts` — every error response in `{ error: { code, message, details? } }`.

## Run them

```powershell
npx tsx 04_error_handling/error_middleware.ts
npx tsx 04_error_handling/async_wrapper.ts
npx tsx 04_error_handling/custom_errors.ts
npx tsx 04_error_handling/validation_errors.ts
npx tsx 04_error_handling/consistent_envelope.ts
```

## Then

- `npx tsx 04_error_handling/exercises.ts` once you complete the TODOs.
- Next: `05_database_postgres/`.

## The four-arg signature gotcha

```ts
app.use((err, req, res, next) => { ... }); // ✅ error middleware
app.use((req, res, next) => { ... });      // ✅ normal middleware
```

Express decides by **arity**. If you accidentally write `(err, req, res) => ...` (three args, no `next`), it counts as normal middleware and never runs. Always include all four parameters even if you don't use them.

## Rule of thumb

- **4xx** — client problem. Your fault is in the message, not in the code.
- **5xx** — your problem. Fix the code, then deploy.

## Further reading

- Express error handling: https://expressjs.com/en/guide/error-handling.html
- Zod issues format: https://zod.dev/?id=error-handling

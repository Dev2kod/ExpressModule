# 04 — Error Handling

A 500 with no body is a leak. Every error your API returns should have a consistent shape, a meaningful status code, and a path through one central middleware.

## Files (in order)

1. `error_middleware.js` — the 4-argument signature `(err, req, res, next)` and where it goes in the stack.
2. `async_wrapper.js` — Express 4 doesn't catch async errors. Wrap your handlers.
3. `custom_errors.js` — `AppError` base class with HTTP status mapping.
4. `validation_errors.js` — turn Zod issues into a clean 422 envelope.
5. `consistent_envelope.js` — every error response in `{ error: { code, message, details? } }`.

## Run them

```powershell
node 04_error_handling/error_middleware.js
node 04_error_handling/async_wrapper.js
node 04_error_handling/custom_errors.js
node 04_error_handling/validation_errors.js
node 04_error_handling/consistent_envelope.js
```

## Then

- `node 04_error_handling/exercises.js` once you complete the TODOs.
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

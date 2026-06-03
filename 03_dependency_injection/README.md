# 03 — Dependency Injection

FastAPI has `Depends`. Express has nothing. So what do you do when a handler needs a DB, a config, a logger, or a clock — and you want to swap them in tests?

Two patterns get you 95% of the way there:

1. **Factory pattern** — build dependencies in `createApp(deps)`, capture them in closures.
2. **`req.app.locals`** — stash them on the app, read them in handlers.

The remaining 5% is a real DI container (tsyringe, awilix). We'll show one briefly so you know when to reach for it (rarely).

## Files (in order)

1. `basic_factory.js` — `createApp({ db, clock })` returns an app that uses those deps.
2. `app_locals.js` — same idea via `req.app.locals`. When to use which.
3. `sub_deps.js` — deps that depend on other deps (service uses repo uses db).
4. `class_deps.js` — class-based services with constructor injection.
5. `tsyringe_intro.js` — DI container with explicit registration (decorators need TypeScript, so we wire it by hand). The "this is what `Depends` resembles" version.
6. `testing_overrides.js` — swap real deps for fakes in tests, no mocking library needed.

## Run them

```powershell
node 03_dependency_injection/basic_factory.js
node 03_dependency_injection/app_locals.js
node 03_dependency_injection/sub_deps.js
node 03_dependency_injection/class_deps.js
node 03_dependency_injection/tsyringe_intro.js
node 03_dependency_injection/testing_overrides.js
```

## Then

- `node 03_dependency_injection/exercises.js` once you complete the TODOs.
- Next: `04_error_handling/`.

## Mental model

"DI" sounds enterprise but it's just: **don't hard-code what could be passed in.**

```ts
// Hard-coded — can't test, can't swap.
function handler(req, res) { db.query(...) }

// Injected — testable, swappable.
const handler = (db) => (req, res) => { db.query(...) }
```

That's the whole idea. The fancier patterns are just ergonomics on top.

## When to reach for a container

Reach for tsyringe / awilix when:
- You have 30+ services with deep dependency graphs.
- You want lifetime management (singleton / scoped / transient).
- You're translating a NestJS / Spring / .NET mental model.

For most Express apps, factories are enough.

## Further reading

- tsyringe: https://github.com/microsoft/tsyringe
- awilix: https://github.com/jeffijoe/awilix

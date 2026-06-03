# 09 — Testing

vitest for the test runner, supertest for making HTTP requests to your app in-process. No network, no separate server. A real Postgres for the DB tests — mocks lie.

## Files (in order)

1. `app_under_test.ts` — exports `createApp(deps)` so tests can pass fakes.
2. `test_basics.spec.ts` — vitest + supertest happy paths.
3. `test_with_db.spec.ts` — per-test transaction rollback against a real Postgres.
4. `fixtures.ts` — `withAuthUser()` helper that registers + logs in once.
5. `mocks_and_overrides.spec.ts` — inject a fake repo via `createApp({ db: fakeDb })`.
6. `vitest.config.ts` — test setup, env loading, the test DB reset hook.

## Run the tests

```powershell
cd D:\Dev\NodeExpress\tut
npm test 09_testing
```

For watch mode:

```powershell
npm run test:watch -- 09_testing
```

## Then

- `npx tsx 09_testing/exercises.ts` once you complete the TODOs.
- Go back to mini-projects 01–03 and add tests.
- Next: `10_async_deep_dive/`.

## Why no mocks for the DB

Mocked databases let bugs through. The transaction works "in the mock," then prod breaks because Postgres applies a constraint the mock didn't model. Use a real Postgres and roll back each test in a transaction — fast enough, infinitely more honest.

## Further reading

- vitest docs: https://vitest.dev/
- supertest: https://github.com/ladjs/supertest

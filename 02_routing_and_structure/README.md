# 02 — Routing and Structure

`app.get(...)` in one big file is fine for a hello world. Real apps split routes into routers, mount them under prefixes, and separate route wiring from handler logic. This chapter shows the layout you'll use for every project after this.

## Files (in order)

1. `router_basics.ts` — `express.Router()`, mounting under `/items`, sub-router prefixes.
2. `controllers_vs_routers.ts` — keep the router thin; put logic in named controller functions.
3. `tags_and_metadata.ts` — JSDoc and lightweight metadata that ch 12 turns into OpenAPI.
4. `modular_app/` — a self-contained mini-app showing the layout: `index.ts` factory + `routers/`.

## Run them

```powershell
npx tsx 02_routing_and_structure/router_basics.ts
npx tsx 02_routing_and_structure/controllers_vs_routers.ts
npx tsx 02_routing_and_structure/tags_and_metadata.ts
npx tsx 02_routing_and_structure/modular_app/index.ts
```

## Then

- `npx tsx 02_routing_and_structure/exercises.ts` once you complete the TODOs.
- Next: **Mini-project 01 (`mini_projects/01_todo_api/`)** — apply this layout to a Todo API. Then chapter `03_dependency_injection/`.

## The pattern you'll see again and again

```
your_app/
├── src/
│   ├── index.ts          # entry: read env, createApp(), listen
│   ├── app.ts            # createApp() — wires middleware + routers
│   └── routers/
│       ├── users.ts      # const r = Router(); r.get(...); export default r;
│       └── items.ts
```

`src/index.ts` is tiny (5–10 lines). `src/app.ts` builds the app but doesn't listen — that makes the app importable in tests (chapter 09). Each router file owns one resource.

## Further reading

- Express routing: https://expressjs.com/en/guide/routing.html
- "API design notes" by tiangolo (still useful even for Express): https://fastapi.tiangolo.com/tutorial/path-params/

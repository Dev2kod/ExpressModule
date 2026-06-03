# Mini-project 03 — Notes API with Auth

Per-user notes. Ownership rules. JWT auth. Tags as a M:N to demonstrate joins.

This one has no `reference/`. You're synthesizing chapters 01–06 — design the layout yourself.

## Acceptance criteria

- `POST /auth/register { email, password }`  → 201 `{ id, email }`; 409 on duplicate email.
- `POST /auth/login    { email, password }`  → 200 `{ token }`; 401 on bad creds.
- `GET  /auth/me`                              → 200 `{ id, email }` (requires Bearer).
- `POST   /notes        { title, body, tags?: string[] }` → 201 your new note.
- `GET    /notes`                                          → 200 list **of your own** notes.
- `GET    /notes/:id`                                      → 200 if yours; 404 otherwise (don't leak existence).
- `PATCH  /notes/:id    { title?, body?, tags? }`          → 200 updated, 404 if not yours.
- `DELETE /notes/:id`                                      → 204, 404 if not yours.
- `GET    /notes?tag=foo`                                  → filter by tag.
- 422 on validation; 401 on missing/invalid token; 403 on forbidden (`requireRole` style).

## Suggested layout

```
src/
├── index.js
├── app.js                # createApp(); error middleware; mount routers
├── core/
│   ├── config.js         # Zod-validated env settings
│   └── security.js       # bcrypt + JWT helpers
├── db.js                 # PrismaClient singleton
├── middleware/
│   ├── auth.js           # requireAuth
│   └── error.js
└── routers/
    ├── auth.js
    └── notes.js
prisma/
└── schema.prisma         # User, Note, Tag, NotesTags (M:N)
```

## Run

```powershell
mkdir D:\Dev\my-notes-api
cd D:\Dev\my-notes-api
npm init -y
# install deps (see ../../package.json for versions)
# write prisma/schema.prisma
# make sure your local Postgres is running (see ../NodeExpress/tut/SETUP.md)
npx prisma migrate dev
node --watch src/index.js
```

## When you're done

- Trace a single request: `curl ... -H "authorization: Bearer ..."`. Did your auth middleware short-circuit on missing token? Did it 401 with a JSON envelope, not a default Express HTML page?
- Is your tag attachment idempotent? `connectOrCreate` is your friend.
- Did you test 403 vs 404? Both are correct for "you can't see this note." Pick one and be consistent.

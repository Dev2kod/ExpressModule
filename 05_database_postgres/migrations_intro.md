# Migrations — `migrate dev` vs `migrate deploy`

Prisma Migrate's two main commands look similar but mean different things.

## `npx prisma migrate dev --name something`

Use during development. It:

1. Compares your `schema.prisma` to the database.
2. Generates a SQL migration file under `prisma/migrations/<timestamp>_<name>/migration.sql`.
3. Applies it to your local DB.
4. Regenerates the Prisma Client.

If your local DB is out of sync (someone else's migration arrived, or you edited a model and the schema drifted), it will offer to **reset**: drop the DB and re-apply all migrations from scratch. That's fine in dev — destroys local data only — but it's how people lose work. Read the prompt before pressing Y.

## `npx prisma migrate deploy`

Use in CI/CD and in production. It applies every pending migration in order. It does NOT generate new ones, does NOT prompt, does NOT reset. Failing forward is the only option.

## Rules

- **Never edit an applied migration.** If you need a fix, write a new migration that fixes it. Prisma records hashes; editing applied SQL is a footgun.
- **Don't commit migrations to a branch you'd ever rebase.** They're append-only.
- **One migration per logical change.** Don't lump rename + add-column + drop-table into one — a botched rollback is harder.
- **Always migrate locally first**, run the app, run tests, then commit.

## Workflow

```powershell
# you edit schema.prisma
npm run prisma:migrate -- --name add_tags    # creates and applies locally
git add prisma/migrations/*
git commit -m "add tags"

# CI/CD:
npm ci
npx prisma migrate deploy
# then start the app
```

## When `db push` is okay

`prisma db push` syncs schema -> DB without writing a migration file. Useful for **prototyping** when the schema is changing every five minutes. Always graduate to `migrate dev` before you commit.

## Rolling back

There is no Prisma "down" migration. To roll back in dev: write a new migration that reverses the change. In production: restore from backup, then apply a fix-forward migration.

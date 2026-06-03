# Models — `prisma/schema.prisma`

The shared schema for this chapter lives at `D:\Dev\NodeExpress\tut\prisma\schema.prisma`. Here it is, annotated.

```prisma
model User {
  id           Int      @id @default(autoincrement())   // primary key
  email        String   @unique                         // index, no duplicates
  passwordHash String                                   // never store plaintext (ch 06)
  createdAt    DateTime @default(now())

  notes Note[]                                          // one-to-many side
}

model Note {
  id        Int      @id @default(autoincrement())
  title     String
  body      String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt                          // auto-touches on update

  authorId Int                                           // foreign key column
  author   User @relation(fields: [authorId], references: [id], onDelete: Cascade)

  @@index([authorId])                                    // speed up "notes by user"
}
```

## What the directives do

- `@id` — primary key.
- `@default(autoincrement())` — Postgres `SERIAL` / sequence.
- `@unique` — adds a unique index and a `UNIQUE` constraint.
- `@default(now())` — server-side default at insert time.
- `@updatedAt` — Prisma sets this field on every `update()`.
- `@relation(fields: [...], references: [...], onDelete: Cascade)` — explicit foreign key.
- `@@index([authorId])` — composite/named index outside a single field.

## Generated client

After `npm run prisma:migrate`, your code can:

```ts
await prisma.note.create({ data: { title: 't', body: 'b', authorId: 1 } });
await prisma.note.findMany({ where: { authorId: 1 }, include: { author: true } });
```

Types come from the schema. Rename a field, the client renames too — no sync step.

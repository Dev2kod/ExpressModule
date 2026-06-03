/**
 * CRUD with Prisma — create / read / update / delete + a transaction.
 *
 * Assumes you've run `npm run prisma:migrate` from the tut root.
 *
 * Run: npx tsx 05_database_postgres/crud.ts
 */

import { prisma } from './client_singleton.js';

async function main(): Promise<void> {
  // CLEANUP — make the script idempotent.
  await prisma.note.deleteMany({});
  await prisma.user.deleteMany({});

  // CREATE
  const alice = await prisma.user.create({
    data: { email: 'alice@example.com', passwordHash: 'fakehash' },
  });
  console.log('created user:', alice);

  // CREATE related
  const note = await prisma.note.create({
    data: { title: 'first note', body: 'hello', authorId: alice.id },
  });
  console.log('created note:', note);

  // READ
  const found = await prisma.note.findMany({
    where: { authorId: alice.id },
    include: { author: { select: { email: true } } },
  });
  console.log('alice notes:', found);

  // UPDATE
  const updated = await prisma.note.update({
    where: { id: note.id },
    data: { body: 'edited body' },
  });
  console.log('updated note:', { id: updated.id, body: updated.body, updatedAt: updated.updatedAt });

  // TRANSACTION — both or neither
  await prisma.$transaction([
    prisma.note.create({ data: { title: 'tx 1', body: '...', authorId: alice.id } }),
    prisma.note.create({ data: { title: 'tx 2', body: '...', authorId: alice.id } }),
  ]);
  const count = await prisma.note.count({ where: { authorId: alice.id } });
  console.log('alice note count after tx:', count);

  // DELETE
  await prisma.note.deleteMany({ where: { authorId: alice.id } });
  await prisma.user.delete({ where: { id: alice.id } });

  console.log('crud done.');
  await prisma.$disconnect();
}

main().catch(async (e) => {
  console.error(e);
  await prisma.$disconnect();
  process.exit(1);
});

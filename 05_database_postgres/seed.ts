/**
 * Seed dev data — registered as `prisma.seed` in package.json (not yet).
 *
 * Idempotent: deletes existing rows, then inserts fresh ones. Good for local
 * development; NOT what you'd do in production seeding.
 *
 * Run: npx tsx 05_database_postgres/seed.ts
 */

import { prisma } from './client_singleton.js';

async function main(): Promise<void> {
  await prisma.note.deleteMany({});
  await prisma.user.deleteMany({});

  const alice = await prisma.user.create({
    data: { email: 'alice@example.com', passwordHash: 'fakehash' },
  });
  const bob = await prisma.user.create({
    data: { email: 'bob@example.com', passwordHash: 'fakehash' },
  });

  await prisma.note.createMany({
    data: [
      { title: 'alice 1', body: '...', authorId: alice.id },
      { title: 'alice 2', body: '...', authorId: alice.id },
      { title: 'bob 1', body: '...', authorId: bob.id },
    ],
  });

  console.log('seeded:', {
    users: await prisma.user.count(),
    notes: await prisma.note.count(),
  });
  await prisma.$disconnect();
}

main().catch(async (e) => {
  console.error(e);
  await prisma.$disconnect();
  process.exit(1);
});

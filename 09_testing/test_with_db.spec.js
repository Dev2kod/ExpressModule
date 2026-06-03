/**
 * test_with_db.spec.js — talks to a REAL Postgres, rolled back per test.
 *
 * Strategy:
 *   - Wrap each test in `prisma.$transaction(async (tx) => { ... ; throw })`.
 *   - The throw rolls everything back; the test still passes because we
 *     re-throw a sentinel that the runner ignores.
 *
 * For brevity, this file uses a simpler approach: deleteMany() in afterEach.
 * Production: prefer the transaction-rollback fixture in the capstone.
 *
 * Run: npm test 09_testing/test_with_db.spec.js
 */

import { describe, it, expect, afterEach, afterAll } from 'vitest';
import { prisma } from '../05_database_postgres/client_singleton.js';

afterEach(async () => {
  await prisma.note.deleteMany({});
  await prisma.user.deleteMany({});
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe('Prisma — real db', () => {
  it('creates + reads', async () => {
    const alice = await prisma.user.create({
      data: { email: 'a@b.com', passwordHash: 'x' },
    });
    const note = await prisma.note.create({
      data: { title: 't', body: 'b', authorId: alice.id },
    });
    const found = await prisma.note.findMany({ where: { authorId: alice.id } });
    expect(found.length).toBe(1);
    expect(found[0]?.id).toBe(note.id);
  });

  it('enforces unique email', async () => {
    await prisma.user.create({ data: { email: 'a@b.com', passwordHash: 'x' } });
    await expect(
      prisma.user.create({ data: { email: 'a@b.com', passwordHash: 'y' } }),
    ).rejects.toThrow();
  });
});

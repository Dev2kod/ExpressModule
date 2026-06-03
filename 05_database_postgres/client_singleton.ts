/**
 * PrismaClient singleton — one connection pool per process.
 *
 * If you `new PrismaClient()` in every file, you'll exhaust Postgres
 * connection slots in dev as hot-reload re-imports modules. Stash one on
 * `globalThis` and reuse it.
 *
 * This module is imported by `crud.ts` and `demo_app.ts`.
 *
 * Run: npx tsx 05_database_postgres/client_singleton.ts
 */

import { PrismaClient } from '@prisma/client';

declare global {
  // eslint-disable-next-line no-var
  var __prisma: PrismaClient | undefined;
}

export const prisma: PrismaClient =
  globalThis.__prisma ?? new PrismaClient({ log: ['warn', 'error'] });

if (process.env.NODE_ENV !== 'production') {
  globalThis.__prisma = prisma;
}

// Demo: a tiny call you can run directly to verify the connection works.
if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, '/')}`) {
  const result = await prisma.$queryRaw<{ now: Date }[]>`SELECT NOW() as now`;
  console.log('db NOW():', result[0]?.now);
  await prisma.$disconnect();
}

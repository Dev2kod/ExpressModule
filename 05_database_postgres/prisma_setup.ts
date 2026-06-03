/**
 * Prisma setup — what the schema and the migration commands do.
 *
 * 1. `prisma/schema.prisma` declares your models and the database connection.
 * 2. `npx prisma migrate dev --name X` reads it, generates SQL, applies it, and
 *    writes a versioned migration file under `prisma/migrations/`.
 * 3. `npx prisma generate` updates the typed Prisma Client in node_modules.
 * 4. Your app imports `PrismaClient` and gets fully-typed query methods.
 *
 * This file just prints the connection target so you can verify .env is right.
 *
 * Run: npx tsx 05_database_postgres/prisma_setup.ts
 */

import 'dotenv/config';

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('DATABASE_URL not set. Copy .env.example to .env first.');
  process.exit(1);
}

// Don't print the password — show only the host:port/db part.
const safe = url.replace(/(:\/\/[^:]+):[^@]+@/, '$1:***@');
console.log('connecting to:', safe);

console.log('\nNext steps:');
console.log('  npm run prisma:migrate   # apply schema to your DB');
console.log('  npm run prisma:studio    # browse data at http://localhost:5555');
console.log('  npx tsx 05_database_postgres/demo_app.ts');

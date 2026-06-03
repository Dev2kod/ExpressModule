/**
 * Database — exercises.
 *
 * Add a third resource: Tags. A Note can have many tags (many-to-many).
 *
 * Tasks:
 *   1. In prisma/schema.prisma, add:
 *        model Tag {
 *          id    Int    @id @default(autoincrement())
 *          name  String @unique
 *          notes Note[]
 *        }
 *      and on Note add `tags Tag[]`. Prisma will create the join table for you.
 *
 *   2. Run `npm run prisma:migrate -- --name add_tags` from the tut root.
 *
 *   3. Then complete the TODOs below — wire endpoints that attach and detach
 *      tags to a note. Verify by hand at http://localhost:3000/notes with
 *      `?include=tags` (or peek in Prisma Studio).
 *
 * Run: npx tsx 05_database_postgres/exercises.ts
 *
 * Hints:
 *   - prisma.note.update({ where:{id}, data:{ tags: { connect: [{id: tagId}] } } });
 *   - prisma.note.update({ where:{id}, data:{ tags: { disconnect: [{id: tagId}] } } });
 *   - prisma.note.findUnique({ where:{id}, include:{ tags: true } });
 */

import express from 'express';
import { prisma } from './client_singleton.js';

const app = express();
app.use(express.json());

// TODO: POST /tags { name }
// TODO: POST /notes/:noteId/tags { tagId }    (attach)
// TODO: DELETE /notes/:noteId/tags/:tagId      (detach)
// TODO: GET /notes/:noteId                     (with tags included)

app.listen(3000, () => console.log('http://localhost:3000'));

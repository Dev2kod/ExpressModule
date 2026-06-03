/**
 * Database — solutions (SKETCH).
 *
 * This is a reference, not a drop-in app. You'd weave these endpoints into
 * demo_app.ts after running the `add_tags` migration.
 *
 * Run (after migration applied): npx tsx 05_database_postgres/solutions.ts
 */

import express from 'express';
import { z } from 'zod';
import { prisma } from './client_singleton.js';

const app = express();
app.use(express.json());

const TagIn = z.object({ name: z.string().min(1) });
const AttachIn = z.object({ tagId: z.number().int().positive() });

app.post('/tags', async (req, res, next) => {
  try {
    // @ts-expect-error — until you run the migration, `tag` doesn't exist on prisma.
    const tag = await prisma.tag.create({ data: TagIn.parse(req.body) });
    res.status(201).json(tag);
  } catch (e) {
    next(e);
  }
});

app.post('/notes/:noteId/tags', async (req, res, next) => {
  try {
    const noteId = Number(req.params.noteId);
    const { tagId } = AttachIn.parse(req.body);
    const note = await prisma.note.update({
      where: { id: noteId },
      // @ts-expect-error — until migration applied.
      data: { tags: { connect: [{ id: tagId }] } },
      include: { tags: true },
    });
    res.json(note);
  } catch (e) {
    next(e);
  }
});

app.delete('/notes/:noteId/tags/:tagId', async (req, res, next) => {
  try {
    const noteId = Number(req.params.noteId);
    const tagId = Number(req.params.tagId);
    await prisma.note.update({
      where: { id: noteId },
      // @ts-expect-error — until migration applied.
      data: { tags: { disconnect: [{ id: tagId }] } },
    });
    res.status(204).end();
  } catch (e) {
    next(e);
  }
});

app.get('/notes/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const note = await prisma.note.findUnique({
      where: { id },
      // @ts-expect-error — until migration applied.
      include: { tags: true, author: { select: { email: true } } },
    });
    if (!note) return res.status(404).json({ error: { code: 'not_found' } });
    res.json(note);
  } catch (e) {
    next(e);
  }
});

app.listen(3000, () => console.log('http://localhost:3000'));

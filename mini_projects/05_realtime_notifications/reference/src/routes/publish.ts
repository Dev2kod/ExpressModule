import { Router } from 'express';
import { z } from 'zod';
import type { RoomManager } from '../ws/manager.js';

const PublishIn = z.object({ text: z.string().min(1) });

export default function (rooms: RoomManager) {
  const r = Router();
  r.post('/:channel', (req, res) => {
    const parsed = PublishIn.safeParse(req.body);
    if (!parsed.success) {
      return res.status(422).json({ error: { code: 'validation', issues: parsed.error.issues } });
    }
    const payload = JSON.stringify({ from: 'rest', text: parsed.data.text });
    const delivered = rooms.broadcast(req.params.channel, payload);
    res.status(201).json({ delivered });
  });
  return r;
}

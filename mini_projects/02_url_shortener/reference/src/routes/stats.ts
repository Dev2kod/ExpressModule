import { Router } from 'express';
import { prisma } from '../db.js';

export default function makeStats() {
  const r = Router();
  r.get('/:code/stats', async (req, res, next) => {
    try {
      const link = await prisma.link.findUnique({ where: { code: req.params.code } });
      if (!link) return res.status(404).json({ error: { code: 'not_found' } });
      res.json({ url: link.url, clicks: link.clicks, createdAt: link.createdAt });
    } catch (e) {
      next(e);
    }
  });
  return r;
}

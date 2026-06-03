import { Router } from 'express';
import { prisma } from '../db.js';

export default function makeRedirect() {
  const r = Router();
  r.get('/:code', async (req, res, next) => {
    try {
      const code = req.params.code;
      const link = await prisma.link.findUnique({ where: { code } });
      if (!link) return res.status(404).json({ error: { code: 'not_found' } });

      // Increment click count without awaiting (fire-and-forget).
      // For higher accuracy use an atomic update + await.
      await prisma.link.update({ where: { code }, data: { clicks: { increment: 1 } } });
      res.redirect(302, link.url);
    } catch (e) {
      next(e);
    }
  });
  return r;
}

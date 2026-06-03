import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../db.js';
import { makeCode } from '../codeGen.js';

const ShortenIn = z.object({ url: z.string().url() });

export default function makeShorten(baseUrl: string) {
  const r = Router();
  r.post('/shorten', async (req, res, next) => {
    try {
      const { url } = ShortenIn.parse(req.body);

      // Try up to 5 times in case of collision (extraordinarily unlikely).
      for (let i = 0; i < 5; i++) {
        const code = makeCode();
        const existing = await prisma.link.findUnique({ where: { code } });
        if (existing) continue;
        const link = await prisma.link.create({ data: { code, url } });
        return res.status(201).json({ code: link.code, shortUrl: `${baseUrl}/${link.code}` });
      }
      res.status(500).json({ error: { code: 'code_gen_exhausted' } });
    } catch (e) {
      next(e);
    }
  });
  return r;
}

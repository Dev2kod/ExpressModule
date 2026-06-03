import express from 'express';
import { ZodError } from 'zod';
import makeShorten from './routes/shorten.js';
import makeRedirect from './routes/redirect.js';
import makeStats from './routes/stats.js';

export function createApp(baseUrl) {
  const app = express();
  app.use(express.json());

  app.get('/health', (_req, res) => res.json({ status: 'ok' }));
  app.use('/', makeShorten(baseUrl));
  app.use('/', makeStats());
  app.use('/', makeRedirect()); // last because it matches /:code

  app.use((err, _req, res, _next) => {
    if (err instanceof ZodError) {
      return res.status(422).json({ error: { code: 'validation', issues: err.issues } });
    }
    console.error(err);
    res.status(500).json({ error: { code: 'internal' } });
  });

  return app;
}

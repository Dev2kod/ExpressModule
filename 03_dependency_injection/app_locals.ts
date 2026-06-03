/**
 * app.locals — Express's built-in DI bag.
 *
 * Anything you put on `app.locals` is reachable from `req.app.locals` inside
 * any handler. Good for things you don't want to thread through every factory.
 *
 * Trade-off:
 *   - Factory: types flow, handler signature shows what it needs.
 *   - app.locals: less wiring, but you lose the type-check on what's available.
 *
 * Run: npx tsx 03_dependency_injection/app_locals.ts
 * Try:
 *   curl http://localhost:3000/version
 */

import express from 'express';

const app = express();

// Stash deps on app.locals at boot.
app.locals.version = '0.1.0';
app.locals.startedAt = new Date();

app.get('/version', (req, res) => {
  // Reach into the bag.
  const version = req.app.locals.version as string;
  const uptimeMs = Date.now() - (req.app.locals.startedAt as Date).getTime();
  res.json({ version, uptimeMs });
});

app.listen(3000, () => console.log('http://localhost:3000'));

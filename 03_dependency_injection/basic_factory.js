/**
 * Factory pattern: dependencies live in closures inside createApp().
 *
 * The handler doesn't know HOW to get a DB or clock — it gets them passed in.
 * Tests pass fakes. Production passes real ones.
 *
 * Run: node 03_dependency_injection/basic_factory.js
 * Try:
 *   curl http://localhost:3000/now
 */

import express from 'express';

export function createApp(deps) {
  const app = express();
  app.use(express.json());

  app.get('/now', (_req, res) => {
    res.json({ greeting: deps.greeting, now: deps.clock().toISOString() });
  });

  return app;
}

// --- production wiring ---
if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, '/')}`) {
  const app = createApp({
    clock: () => new Date(),
    greeting: 'Hello',
  });
  app.listen(3000, () => console.log('http://localhost:3000'));
}

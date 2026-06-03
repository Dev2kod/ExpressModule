/**
 * Factory pattern: dependencies live in closures inside createApp().
 *
 * The handler doesn't know HOW to get a DB or clock — it gets them passed in.
 * Tests pass fakes. Production passes real ones.
 *
 * Run: npx tsx 03_dependency_injection/basic_factory.ts
 * Try:
 *   curl http://localhost:3000/now
 */

import express from 'express';

// Define the shape of what handlers can ask for.
type Deps = {
  clock: () => Date;
  greeting: string;
};

export function createApp(deps: Deps): express.Express {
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

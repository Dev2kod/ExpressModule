/**
 * tsyringe — a real DI container. The closest thing to FastAPI's `Depends`.
 *
 * You decorate classes with `@injectable()` and resolve them from a container.
 * Lifetimes (singleton vs transient) are first-class.
 *
 * This is OPTIONAL — most Express apps don't need it. Showing it so you know.
 *
 * Run: npx tsx 03_dependency_injection/tsyringe_intro.ts
 * Try:
 *   curl http://localhost:3000/whoami
 */

import 'reflect-metadata'; // tsyringe needs decorator metadata at runtime
import { container, injectable, singleton } from 'tsyringe';
import express from 'express';

@singleton()
class Clock {
  now(): Date {
    return new Date();
  }
}

@injectable()
class WhoAmI {
  constructor(private readonly clock: Clock) {}
  describe(): { now: string } {
    return { now: this.clock.now().toISOString() };
  }
}

export function createApp() {
  const app = express();
  app.use(express.json());

  app.get('/whoami', (_req, res) => {
    const w = container.resolve(WhoAmI); // container injects Clock
    res.json(w.describe());
  });

  return app;
}

if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, '/')}`) {
  createApp().listen(3000, () => console.log('http://localhost:3000'));
}

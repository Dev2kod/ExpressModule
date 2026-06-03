/**
 * tsyringe — a real DI container. The closest thing to FastAPI's `Depends`.
 *
 * In TypeScript you decorate classes with `@injectable()` and tsyringe reads
 * the constructor's parameter *types* (via `emitDecoratorMetadata`) to know
 * what to inject. Plain JavaScript has no decorators + no emitted type
 * metadata, so here we register dependencies EXPLICITLY with the container
 * instead. Same idea — a container that owns construction and lifetimes
 * (singleton vs transient) — just wired by hand.
 *
 * This is OPTIONAL — most Express apps don't need it. Showing it so you know.
 *
 * Run: node 03_dependency_injection/tsyringe_intro.js
 * Try:
 *   curl http://localhost:3000/whoami
 */

import { container, Lifecycle } from 'tsyringe';
import express from 'express';

class Clock {
  now() {
    return new Date();
  }
}

class WhoAmI {
  constructor(clock) {
    this.clock = clock;
  }
  describe() {
    return { now: this.clock.now().toISOString() };
  }
}

// Register with string tokens. Clock is a singleton (one instance, cached);
// WhoAmI is built by a factory that pulls Clock out of the container — this
// is the manual equivalent of constructor injection.
container.register('Clock', { useClass: Clock }, { lifecycle: Lifecycle.Singleton });
container.register('WhoAmI', {
  useFactory: (c) => new WhoAmI(c.resolve('Clock')),
});

export function createApp() {
  const app = express();
  app.use(express.json());

  app.get('/whoami', (_req, res) => {
    const w = container.resolve('WhoAmI'); // container injects Clock
    res.json(w.describe());
  });

  return app;
}

if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, '/')}`) {
  createApp().listen(3000, () => console.log('http://localhost:3000'));
}

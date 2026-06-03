/**
 * Class-based services with constructor injection.
 *
 * Same idea as sub_deps.js, but each layer is a class. Handy when:
 *   - the service has state (cache, counters)
 *   - you want lifecycle methods (start/stop/dispose)
 *   - you're translating an OO codebase mental model
 *
 * Run: node 03_dependency_injection/class_deps.js
 * Try:
 *   curl http://localhost:3000/counter
 *   curl -X POST http://localhost:3000/counter
 */

import express from 'express';

class CounterStore {
  n = 0;
  get value() {
    return this.n;
  }
  increment() {
    return ++this.n;
  }
}

class CounterService {
  constructor(store) {
    this.store = store;
  }
  read() {
    return this.store.value;
  }
  tick() {
    return this.store.increment();
  }
}

export function createApp() {
  const store = new CounterStore();
  const service = new CounterService(store);

  const app = express();
  app.use(express.json());

  app.get('/counter', (_req, res) => res.json({ value: service.read() }));
  app.post('/counter', (_req, res) => res.status(201).json({ value: service.tick() }));
  return app;
}

if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, '/')}`) {
  createApp().listen(3000, () => console.log('http://localhost:3000'));
}

import express from 'express';
import publishRouter from './routes/publish.js';
import channelsRouter from './routes/channels.js';

export function createApp(rooms) {
  const app = express();
  app.use(express.json());
  app.get('/health', (_req, res) => res.json({ status: 'ok' }));
  app.use('/publish', publishRouter(rooms));
  app.use('/channels', channelsRouter(rooms));
  return app;
}

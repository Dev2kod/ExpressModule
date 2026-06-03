import express from 'express';
import publishRouter from './routes/publish.js';
import channelsRouter from './routes/channels.js';
import type { RoomManager } from './ws/manager.js';

export function createApp(rooms: RoomManager): express.Express {
  const app = express();
  app.use(express.json());
  app.get('/health', (_req, res) => res.json({ status: 'ok' }));
  app.use('/publish', publishRouter(rooms));
  app.use('/channels', channelsRouter(rooms));
  return app;
}

/**
 * Entry — read env, build the app, start listening.
 *
 * Run (dev):  npm run dev
 * Run (prod): node dist/index.js
 */

import 'dotenv/config';
import { settings } from './core/config.js';
import { createApp } from './app.js';
import { logger } from './core/logger.js';

const app = createApp();
app.listen(settings.PORT, () => {
  logger.info({ port: settings.PORT }, 'listening');
});

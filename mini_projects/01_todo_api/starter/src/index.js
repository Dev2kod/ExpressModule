/**
 * Entry — read PORT, call createApp(), listen.
 *
 * Run: npm run dev
 */

import { createApp } from './app.js';

const port = Number(process.env.PORT ?? 3000);
createApp().listen(port, () => console.log(`http://localhost:${port}`));

/**
 * helmet — sets a sensible default set of security response headers.
 *
 * Out of the box, helmet sets:
 *   - Content-Security-Policy (you'll customize)
 *   - Strict-Transport-Security
 *   - X-Content-Type-Options: nosniff
 *   - X-Frame-Options: SAMEORIGIN
 *   - Referrer-Policy
 *   - and others
 *
 * Run: npx tsx 07_middleware_and_cors/helmet_security.ts
 * Try:
 *   curl -i http://localhost:3000/
 *   # look at the response headers — you didn't set any of those.
 */

import express from 'express';
import helmet from 'helmet';

const app = express();

app.use(
  helmet({
    // Default CSP can break embedded resources. Tune per app.
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", 'data:'],
      },
    },
    crossOriginEmbedderPolicy: false, // relax if you serve images from CDNs
  }),
);

app.get('/', (_req, res) => res.json({ ok: true }));

app.listen(3000, () => console.log('http://localhost:3000'));

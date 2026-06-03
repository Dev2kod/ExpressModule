/**
 * Security hardening — helmet config deep dive.
 *
 * - CSP: deny by default, allow only the specific sources you use.
 * - HSTS: tell browsers to use HTTPS for N seconds.
 * - X-Content-Type-Options: nosniff -- already on by default.
 * - Referrer-Policy: 'strict-origin-when-cross-origin' is a sane default.
 * - Permissions-Policy: opt out of geolocation, camera, etc. unless used.
 *
 * Run: npx tsx 12_advanced_topics/security_hardening.ts
 * Try:
 *   curl -i http://localhost:3000/
 */

import express from 'express';
import helmet from 'helmet';

const app = express();

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'"],
        imgSrc: ["'self'", 'data:'],
        connectSrc: ["'self'"],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
      },
    },
    strictTransportSecurity: {
      // 6 months. Bump to 2 years once you're confident.
      maxAge: 60 * 60 * 24 * 180,
      includeSubDomains: true,
      // preload: true,  // only flip this once you've submitted to the HSTS preload list
    },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    crossOriginEmbedderPolicy: false,
    crossOriginOpenerPolicy: { policy: 'same-origin' },
  }),
);

app.disable('x-powered-by');

app.get('/', (_req, res) => res.json({ ok: true }));

app.listen(3000, () => console.log('http://localhost:3000'));

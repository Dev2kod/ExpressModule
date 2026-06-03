/**
 * Signed URLs — share a download link that expires, without auth on the path.
 *
 * Compute HMAC over (path + expiry). Embed both in the URL. On GET, verify the
 * signature and check the expiry.
 *
 * Run: npx tsx 08_files_and_background_tasks/signed_urls.ts
 * Try:
 *   curl -X POST http://localhost:3000/sign/package.json
 *   # then curl the returned URL
 */

import express from 'express';
import { createHmac, timingSafeEqual } from 'node:crypto';

const SECRET = process.env.SIGN_SECRET ?? 'dev-secret-not-for-prod';

function sign(name: string, expiry: number): string {
  return createHmac('sha256', SECRET).update(`${name}:${expiry}`).digest('hex');
}

function verify(name: string, expiry: number, signature: string): boolean {
  const expected = Buffer.from(sign(name, expiry), 'hex');
  const got = Buffer.from(signature, 'hex');
  if (expected.length !== got.length) return false;
  return timingSafeEqual(expected, got);
}

const app = express();

app.post('/sign/:name', (req, res) => {
  const name = req.params.name;
  const expiry = Date.now() + 5 * 60_000; // 5 minutes
  const signature = sign(name, expiry);
  res.json({
    url: `http://localhost:3000/d/${encodeURIComponent(name)}?exp=${expiry}&sig=${signature}`,
  });
});

app.get('/d/:name', (req, res) => {
  const name = req.params.name;
  const exp = Number(req.query.exp);
  const sig = String(req.query.sig);
  if (!Number.isFinite(exp) || !sig) return res.status(400).json({ error: { code: 'bad_link' } });
  if (Date.now() > exp) return res.status(410).json({ error: { code: 'expired' } });
  if (!verify(name, exp, sig)) return res.status(403).json({ error: { code: 'bad_signature' } });
  res.json({ ok: true, name });
});

app.listen(3000, () => console.log('http://localhost:3000'));

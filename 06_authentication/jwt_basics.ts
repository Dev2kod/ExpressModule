/**
 * JWT — sign, verify, expire.
 *
 * A JWT is `header.payload.signature`. The header and payload are base64-encoded
 * JSON (anyone can read them). The signature proves the server issued it.
 *
 *   Header:    {"alg":"HS256","typ":"JWT"}
 *   Payload:   {"sub":"42","exp":1700000000}
 *   Signature: HMAC-SHA256(base64(header) + "." + base64(payload), SECRET)
 *
 * Run: npx tsx 06_authentication/jwt_basics.ts
 */

import 'dotenv/config';
import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET ?? 'dev-secret-not-for-prod';

// 1. Sign — include only what handlers will need. Never put passwords or
//    privacy-sensitive data in the payload (it's readable by anyone).
const token = jwt.sign(
  { sub: '42', role: 'admin' },
  SECRET,
  { algorithm: 'HS256', expiresIn: '15m' },
);
console.log('token:', token);

// 2. Verify — throws if signature is bad or expiry is past.
const payload = jwt.verify(token, SECRET) as jwt.JwtPayload;
console.log('payload:', payload);

// 3. Decoded without verifying — useful for inspection, NEVER for trust.
console.log('decoded (untrusted):', jwt.decode(token));

// 4. Expired tokens
const old = jwt.sign({ sub: 'expired' }, SECRET, { expiresIn: '-1s' });
try {
  jwt.verify(old, SECRET);
} catch (e) {
  console.log('expired -> error:', (e as Error).message);
}

// 5. Wrong secret -> JsonWebTokenError
try {
  jwt.verify(token, 'wrong-secret');
} catch (e) {
  console.log('bad signature -> error:', (e as Error).message);
}

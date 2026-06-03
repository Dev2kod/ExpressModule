/**
 * requireAuth — middleware that verifies the Bearer token and attaches req.user.
 *
 * Mount on any route that needs to know who the caller is.
 *
 * Run: npx tsx 06_authentication/auth_middleware.ts
 * Try:
 *   curl http://localhost:3000/me                                       -> 401
 *   TOKEN=$(curl -s -X POST http://localhost:3000/_dev/token | jq -r .token)
 *   curl http://localhost:3000/me -H "authorization: Bearer $TOKEN"     -> 200
 */

import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET ?? 'dev-secret-not-for-prod';

// Add `user` to the Request type — module augmentation.
declare global {
  namespace Express {
    interface Request {
      user?: { id: string };
    }
  }
}

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const header = req.header('authorization') ?? '';
  if (!header.startsWith('Bearer ')) {
    res.status(401).json({ error: { code: 'unauthorized' } });
    return;
  }
  const token = header.slice('Bearer '.length);
  try {
    const payload = jwt.verify(token, SECRET) as jwt.JwtPayload;
    if (!payload.sub) throw new Error('missing sub');
    req.user = { id: String(payload.sub) };
    next();
  } catch {
    res.status(401).json({ error: { code: 'invalid_token' } });
  }
}

const app = express();
app.use(express.json());

// Dev helper — issues a token without checking a password. Don't ship this.
app.post('/_dev/token', (_req, res) => {
  const token = jwt.sign({ sub: 'dev-user' }, SECRET, { expiresIn: '10m' });
  res.json({ token });
});

app.get('/me', requireAuth, (req, res) => {
  res.json({ id: req.user!.id });
});

app.listen(3000, () => console.log('http://localhost:3000'));

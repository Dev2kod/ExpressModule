/**
 * roles_rbac — `requireRole('admin')` higher-order middleware.
 *
 * The role is baked into the JWT at login time. Don't trust a role from query
 * params or request body — the only source of truth is the verified token.
 *
 * Run: npx tsx 06_authentication/roles_rbac.ts
 * Try:
 *   USER_TOKEN=$(curl -s -X POST 'http://localhost:3000/_dev/token?role=user'  | jq -r .token)
 *   ADMIN_TOKEN=$(curl -s -X POST 'http://localhost:3000/_dev/token?role=admin' | jq -r .token)
 *   curl http://localhost:3000/admin/ping -H "authorization: Bearer $USER_TOKEN"  -> 403
 *   curl http://localhost:3000/admin/ping -H "authorization: Bearer $ADMIN_TOKEN" -> 200
 */

import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET ?? 'dev-secret-not-for-prod';

declare global {
  namespace Express {
    interface Request {
      user?: { id: string; role: 'user' | 'admin' };
    }
  }
}

function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const header = req.header('authorization') ?? '';
  if (!header.startsWith('Bearer ')) {
    res.status(401).json({ error: { code: 'unauthorized' } });
    return;
  }
  try {
    const payload = jwt.verify(header.slice(7), SECRET) as jwt.JwtPayload & { role?: string };
    req.user = { id: String(payload.sub), role: (payload.role === 'admin' ? 'admin' : 'user') };
    next();
  } catch {
    res.status(401).json({ error: { code: 'invalid_token' } });
  }
}

function requireRole(role: 'admin'): express.RequestHandler {
  return (req, res, next) => {
    if (req.user?.role !== role) {
      res.status(403).json({ error: { code: 'forbidden' } });
      return;
    }
    next();
  };
}

const app = express();
app.use(express.json());

app.post('/_dev/token', (req, res) => {
  const role = req.query.role === 'admin' ? 'admin' : 'user';
  const token = jwt.sign({ sub: '1', role }, SECRET, { expiresIn: '10m' });
  res.json({ token, role });
});

app.get('/admin/ping', requireAuth, requireRole('admin'), (req, res) => {
  res.json({ ok: true, user: req.user });
});

app.listen(3000, () => console.log('http://localhost:3000'));

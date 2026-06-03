/**
 * Password hashing + JWT helpers. Used in M2+.
 */

import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { settings } from './config.js';

const ROUNDS = 12;

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, ROUNDS);
}

export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export function signToken(userId: number): string {
  return jwt.sign({ sub: String(userId) }, settings.JWT_SECRET, { expiresIn: '30m' });
}

export function verifyToken(token: string): { sub: string } {
  const payload = jwt.verify(token, settings.JWT_SECRET) as jwt.JwtPayload;
  if (!payload.sub) throw new Error('missing sub');
  return { sub: String(payload.sub) };
}

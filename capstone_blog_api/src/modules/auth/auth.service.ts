/**
 * Auth service — wraps DB writes for register and the login check.
 *
 * TODO(milestone 2): implement registerUser, loginUser. Use core/security.ts
 *   for hashing + JWT. Use db/client.ts for prisma.
 */

import { prisma } from '../../db/client.js';
import { hashPassword, verifyPassword, signToken } from '../../core/security.js';
import { ConflictError, UnauthorizedError } from '../../middleware/error.js';

export async function registerUser(email: string, password: string) {
  // TODO(milestone 2):
  //   check uniqueness -> ConflictError('email_taken') on conflict
  //   hash password, persist user, return { id, email }
  throw new Error('not implemented (milestone 2)');
}

export async function loginUser(email: string, password: string): Promise<{ token: string }> {
  // TODO(milestone 2):
  //   look up user, verify password, signToken(user.id)
  //   on miss / bad password: throw UnauthorizedError('invalid_credentials')
  throw new Error('not implemented (milestone 2)');
}

export async function getUserById(id: number) {
  // TODO(milestone 2): return { id, email } or throw NotFoundError
  return prisma.user.findUnique({ where: { id }, select: { id: true, email: true } });
}

/**
 * Password hashing — bcrypt.
 *
 * NEVER store plaintext passwords. NEVER use sha256/md5 — those are fast,
 * which is exactly the wrong property for a password hash. bcrypt is slow on
 * purpose; the slowness is the security.
 *
 * Run: npx tsx 06_authentication/password_hashing.ts
 */

import bcrypt from 'bcrypt';

// Cost factor — higher = slower = more secure. 12 takes ~250ms on a laptop.
// Pick the highest your login latency budget allows. 10 is the historic floor.
const ROUNDS = 12;

async function main(): Promise<void> {
  const password = 'correct horse battery staple';

  // Hash at registration.
  const hash = await bcrypt.hash(password, ROUNDS);
  console.log('hash:', hash);
  // Looks like:  $2b$12$<22-char salt><31-char hash>

  // Verify at login.
  const ok = await bcrypt.compare(password, hash);
  const bad = await bcrypt.compare('wrong', hash);
  console.log('ok:', ok, 'bad:', bad);

  // Each hash() of the same password gives a DIFFERENT output (the salt is random).
  const a = await bcrypt.hash(password, ROUNDS);
  const b = await bcrypt.hash(password, ROUNDS);
  console.log('two hashes differ:', a !== b);

  // bcrypt.compare is the only safe way to verify — it's constant-time per byte.
  // DO NOT do `hash === otherHash`.
}

main();

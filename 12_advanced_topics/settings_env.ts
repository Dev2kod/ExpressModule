/**
 * Settings — read process.env, validate with Zod, freeze. Fail fast on boot.
 *
 * Run: npx tsx 12_advanced_topics/settings_env.ts
 */

import 'dotenv/config';
import { z } from 'zod';

const SettingsSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(3000),
  DATABASE_URL: z.string().url(),
  REDIS_URL: z.string().url().default('redis://localhost:6379'),
  JWT_SECRET: z.string().min(32, 'JWT_SECRET must be at least 32 chars'),
  LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error']).default('info'),
});

export type Settings = z.infer<typeof SettingsSchema>;

function loadSettings(): Settings {
  const r = SettingsSchema.safeParse(process.env);
  if (!r.success) {
    console.error('Bad environment:');
    for (const issue of r.error.issues) {
      console.error(`  ${issue.path.join('.')}: ${issue.message}`);
    }
    process.exit(1);
  }
  return r.data;
}

export const settings = loadSettings();

if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, '/')}`) {
  console.log('settings:', {
    ...settings,
    JWT_SECRET: '***',
    DATABASE_URL: settings.DATABASE_URL.replace(/(:\/\/[^:]+):[^@]+@/, '$1:***@'),
  });
}

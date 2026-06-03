/**
 * Settings — Zod-validated env. Fail fast on bad config.
 */

import { z } from 'zod';

const SettingsSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(8000),
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string().min(32, 'JWT_SECRET must be at least 32 chars'),
  LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error']).default('info'),
});

export type Settings = z.infer<typeof SettingsSchema>;

function load(): Settings {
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

export const settings: Settings = load();

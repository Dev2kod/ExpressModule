/**
 * Auth Zod schemas. Wire to the router in M2.
 */

import { z } from 'zod';

export const Credentials = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export type Credentials = z.infer<typeof Credentials>;

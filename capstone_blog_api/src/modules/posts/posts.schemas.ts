// TODO(milestone 3): Zod schemas for Post create/update.
import { z } from 'zod';

export const PostIn = z.object({
  title: z.string().min(1).max(200),
  body: z.string().min(1),
  // TODO(milestone 4): tags: z.array(z.string().min(1)).optional(),
});

export const PostPatch = PostIn.partial();

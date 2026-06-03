// TODO(milestone 4): Zod schemas for Comment.
import { z } from 'zod';

export const CommentIn = z.object({
  body: z.string().min(1).max(2000),
});

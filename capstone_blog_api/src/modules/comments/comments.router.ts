// TODO(milestone 4): comment endpoints. Mount under /posts/:postId/comments.

import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';

const r = Router({ mergeParams: true });

r.get('/', async (_req, _res, _next) => {
  // TODO(milestone 4): list comments for the post, paginated
});

r.post('/', requireAuth, async (_req, _res, _next) => {
  // TODO(milestone 4): create comment for req.params.postId
});

export default r;

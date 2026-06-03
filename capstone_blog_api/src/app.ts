/**
 * createApp() — wire middleware + routers. Doesn't listen; tests import it.
 */

import express from 'express';
import healthRouter from './modules/health/health.router.js';
import { requestId } from './middleware/requestId.js';
import { errorMiddleware } from './middleware/error.js';
import { httpLogger } from './core/logger.js';

// TODO(milestone 2): import authRouter from './modules/auth/auth.router.js';
// TODO(milestone 3): import postsRouter from './modules/posts/posts.router.js';
// TODO(milestone 4): import commentsRouter from './modules/comments/comments.router.js';

export function createApp(): express.Express {
  const app = express();
  app.disable('x-powered-by');

  app.use(express.json());
  app.use(requestId);
  app.use(httpLogger);

  app.use('/', healthRouter);

  // TODO(milestone 2): app.use('/auth', authRouter);
  // TODO(milestone 3): app.use('/posts', postsRouter);
  // TODO(milestone 4): app.use('/posts/:postId/comments', commentsRouter);

  // Error middleware MUST be last.
  app.use(errorMiddleware);
  return app;
}

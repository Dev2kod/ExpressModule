/**
 * Express 4 doesn't catch async rejections — you must call next(err) yourself,
 * or wrap the handler so it does.
 *
 * (Express 5, when it lands stable, handles this natively. Until then: wrapper.)
 *
 * Run: npx tsx 04_error_handling/async_wrapper.ts
 * Try:
 *   curl http://localhost:3000/wrapped     -> 500 error envelope
 *   curl http://localhost:3000/unwrapped   -> hangs forever (KILL with Ctrl+C)
 */

import express, {
  type NextFunction,
  type Request,
  type RequestHandler,
  type Response,
} from 'express';

// Generic wrapper: any thrown rejection -> next(err) -> error middleware.
export function asyncHandler<T = unknown>(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<T>,
): RequestHandler {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

const app = express();
app.use(express.json());

app.get(
  '/wrapped',
  asyncHandler(async (_req, _res) => {
    await new Promise((r) => setTimeout(r, 10));
    throw new Error('async boom');
  }),
);

// NEVER do this — left here so you can SEE the hang.
app.get('/unwrapped', async (_req, _res) => {
  await new Promise((r) => setTimeout(r, 10));
  throw new Error('async boom'); // Express 4 doesn't see this.
});

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  res.status(500).json({ error: { code: 'internal', message: (err as Error).message } });
});

app.listen(3000, () => console.log('http://localhost:3000'));

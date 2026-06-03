/**
 * BullMQ — Redis-backed job queue. Survives restart. Retries built in.
 *
 * Architecture:
 *   - Producer: HTTP handler calls queue.add(...).
 *   - Worker:   a process (could be same or different machine) running new Worker(...).
 *   - Redis stores the job until a worker picks it up.
 *
 * Prereq: docker compose up -d redis
 *
 * Run: npx tsx 08_files_and_background_tasks/bullmq_intro.ts
 * Try:
 *   curl -X POST http://localhost:3000/scan -H "content-type: application/json" -d "{\"path\":\"./uploads/x.png\"}"
 */

import 'dotenv/config';
import express from 'express';
import { Queue, Worker, QueueEvents } from 'bullmq';

const connection = { url: process.env.REDIS_URL ?? 'redis://localhost:6379' } as const;

// 1. Define the queue (producer side).
type ScanJob = { path: string };
const scanQueue = new Queue<ScanJob>('scan', { connection });

// 2. Define the worker (consumer side). In production this often lives in a
//    separate process so it scales independently.
const worker = new Worker<ScanJob>(
  'scan',
  async (job) => {
    console.log(`[worker] scanning ${job.data.path}`);
    await new Promise((r) => setTimeout(r, 200));
    return { clean: true };
  },
  { connection },
);
worker.on('completed', (job, result) => console.log(`[worker] ${job.id} done`, result));
worker.on('failed', (job, err) => console.log(`[worker] ${job?.id} failed:`, err.message));

const events = new QueueEvents('scan', { connection });
events.on('waiting', ({ jobId }) => console.log(`[queue] waiting ${jobId}`));

// 3. HTTP producer
const app = express();
app.use(express.json());

app.post('/scan', async (req, res) => {
  const path = String(req.body?.path ?? '');
  if (!path) return res.status(422).json({ error: { code: 'path_required' } });

  // attempts: 3 retries with exponential backoff
  const job = await scanQueue.add('scan', { path }, {
    attempts: 3,
    backoff: { type: 'exponential', delay: 500 },
    removeOnComplete: 100, // keep last 100 in case you want to inspect
    removeOnFail: 100,
  });
  res.status(202).json({ jobId: job.id });
});

app.listen(3000, () => console.log('http://localhost:3000'));

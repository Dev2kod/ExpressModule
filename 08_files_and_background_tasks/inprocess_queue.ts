/**
 * In-process queue — EventEmitter + setImmediate.
 *
 * Adequate for "fire and forget, OK if lost on restart". NOT for billing,
 * emails, or anything you'd be upset to lose.
 *
 * Run: npx tsx 08_files_and_background_tasks/inprocess_queue.ts
 */

import express from 'express';
import { EventEmitter } from 'node:events';

type Job = { kind: 'send_email'; payload: { to: string; subject: string } };
const queue = new EventEmitter();

queue.on('job', async (job: Job) => {
  try {
    console.log(`[worker] ${job.kind}`, job.payload);
    await new Promise((r) => setTimeout(r, 50)); // pretend work
    console.log(`[worker] ${job.kind} done`);
  } catch (e) {
    console.error('[worker] failed:', e);
  }
});

function enqueue(job: Job): void {
  // setImmediate -> runs after current request finishes responding.
  setImmediate(() => queue.emit('job', job));
}

const app = express();
app.use(express.json());

app.post('/emails', (req, res) => {
  const to = String(req.body?.to ?? 'unknown');
  const subject = String(req.body?.subject ?? '(no subject)');
  enqueue({ kind: 'send_email', payload: { to, subject } });
  res.status(202).json({ accepted: true });
});

app.listen(3000, () => console.log('http://localhost:3000'));

/**
 * multer — multipart/form-data uploads.
 *
 * Stores files to disk under ./uploads (created on demand). Real apps usually
 * stream to S3 / GCS / Azure Blob; same multer API, just swap the storage
 * engine (multer-s3, etc.).
 *
 * Run: npx tsx 08_files_and_background_tasks/multer_upload.ts
 * Try:
 *   curl -F "file=@some.png" http://localhost:3000/upload
 *   curl -F "files=@a.png" -F "files=@b.png" http://localhost:3000/uploads
 */

import express from 'express';
import multer from 'multer';
import { mkdir } from 'node:fs/promises';

await mkdir('./uploads', { recursive: true });

const upload = multer({
  dest: './uploads',
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (_req, file, cb) => {
    const ok = ['image/png', 'image/jpeg', 'application/pdf'].includes(file.mimetype);
    cb(ok ? null : new Error(`disallowed mime: ${file.mimetype}`), ok);
  },
});

const app = express();

app.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(422).json({ error: { code: 'no_file' } });
  res.status(201).json({
    storedAt: req.file.path,
    originalName: req.file.originalname,
    size: req.file.size,
    mime: req.file.mimetype,
  });
});

app.post('/uploads', upload.array('files', 5), (req, res) => {
  const files = (req.files as Express.Multer.File[]) ?? [];
  res.status(201).json(files.map((f) => ({ name: f.originalname, size: f.size })));
});

app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ error: { code: err.code, message: err.message } });
  }
  res.status(400).json({ error: { message: (err as Error).message } });
});

app.listen(3000, () => console.log('http://localhost:3000'));

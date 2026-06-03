import { Router } from 'express';

export default function (rooms) {
  const r = Router();
  r.get('/', (_req, res) => res.json(rooms.summary()));
  return r;
}

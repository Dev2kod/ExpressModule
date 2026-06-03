import { Router } from 'express';
import type { RoomManager } from '../ws/manager.js';

export default function (rooms: RoomManager) {
  const r = Router();
  r.get('/', (_req, res) => res.json(rooms.summary()));
  return r;
}

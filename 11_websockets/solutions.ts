/**
 * WebSockets — solutions.
 *
 * Run: npx tsx 11_websockets/solutions.ts
 */

import assert from 'node:assert/strict';
import { WebSocketServer, WebSocket } from 'ws';

class RoomManager {
  private rooms = new Map<string, Set<WebSocket>>();
  join(room: string, socket: WebSocket): void {
    let set = this.rooms.get(room);
    if (!set) {
      set = new Set();
      this.rooms.set(room, set);
    }
    set.add(socket);
    socket.on('close', () => this.rooms.get(room)?.delete(socket));
  }
  broadcast(room: string, data: string): void {
    for (const s of this.rooms.get(room) ?? []) {
      if (s.readyState === WebSocket.OPEN) s.send(data);
    }
  }
}

const rooms = new RoomManager();
const wss = new WebSocketServer({ port: 0 });
wss.on('connection', (socket, req) => {
  const room = new URL(req.url ?? '/', 'http://x').searchParams.get('room') ?? 'default';
  rooms.join(room, socket);
  socket.on('message', (m) => rooms.broadcast(room, m.toString()));
});

async function main(): Promise<void> {
  await new Promise((r) => wss.once('listening', r));
  const port = (wss.address() as { port: number }).port;
  const url = (room: string) => `ws://localhost:${port}/?room=${room}`;
  const ready = (s: WebSocket) => new Promise((res) => s.once('open', () => res(null)));
  const once = (s: WebSocket) =>
    new Promise<string>((res) => s.once('message', (m) => res(m.toString())));

  const a = new WebSocket(url('lobby'));
  const b = new WebSocket(url('lobby'));
  const c = new WebSocket(url('other'));
  await Promise.all([ready(a), ready(b), ready(c)]);

  const recvA = once(a);
  b.send('hi from b');
  assert.equal(await recvA, 'hi from b');

  let cGot: string | null = null;
  c.once('message', (m) => (cGot = m.toString()));
  await new Promise((r) => setTimeout(r, 50));
  assert.equal(cGot, null);

  for (const s of [a, b, c]) s.close();
  wss.close();
  console.log('All exercises passed.');
}

main();

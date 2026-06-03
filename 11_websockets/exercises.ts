/**
 * WebSockets — exercises.
 *
 * Build a multi-room chat server, then assert two clients in the same room
 * both receive a message from a third client.
 *
 * Run: npx tsx 11_websockets/exercises.ts
 */

import assert from 'node:assert/strict';
import { WebSocketServer, WebSocket } from 'ws';

// ---------------------------------------------------------------------------
// 1. Implement RoomManager.join(room, socket) and broadcast(room, data).
//    Auto-leave on socket close.
// ---------------------------------------------------------------------------
class RoomManager {
  // TODO: store rooms
  join(_room: string, _socket: WebSocket): void {
    // TODO
  }
  broadcast(_room: string, _data: string): void {
    // TODO
  }
}

// ---------------------------------------------------------------------------
// 2. Start a WebSocketServer on a random port. On connection:
//    - read ?room=... from the request URL
//    - join the room
//    - on message, broadcast to the room
// ---------------------------------------------------------------------------
const rooms = new RoomManager();
const wss = new WebSocketServer({ port: 0 });
// TODO

// --- tests below — don't edit ---

async function main(): Promise<void> {
  await new Promise((r) => wss.once('listening', r));
  const port = (wss.address() as { port: number }).port;
  const url = (room: string) => `ws://localhost:${port}/?room=${room}`;

  function ready(s: WebSocket): Promise<void> {
    return new Promise((res) => s.once('open', () => res()));
  }
  function once(s: WebSocket): Promise<string> {
    return new Promise((res) => s.once('message', (m) => res(m.toString())));
  }

  const a = new WebSocket(url('lobby'));
  const b = new WebSocket(url('lobby'));
  const c = new WebSocket(url('other'));
  await Promise.all([ready(a), ready(b), ready(c)]);

  const recvA = once(a);
  const recvB = once(b);
  b.send('hi from b');

  assert.equal(await recvA, 'hi from b'); // a should see it
  // b might see its own broadcast — accept either:
  await Promise.race([recvB, new Promise((r) => setTimeout(r, 50))]);

  // c (in a different room) should NOT receive 'hi from b' within 50ms
  let cGot: string | null = null;
  c.once('message', (m) => (cGot = m.toString()));
  await new Promise((r) => setTimeout(r, 50));
  assert.equal(cGot, null);

  for (const s of [a, b, c]) s.close();
  wss.close();
  console.log('All exercises passed.');
}

main();

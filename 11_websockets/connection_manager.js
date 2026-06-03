/**
 * Connection manager — typed class for tracking sockets per room.
 *
 * Wraps `ws` so you can broadcast to a named room from anywhere in the app.
 *
 * Run: node 11_websockets/connection_manager.js
 * Test:
 *   const s1 = new WebSocket('ws://localhost:3000?room=lobby');
 *   const s2 = new WebSocket('ws://localhost:3000?room=lobby');
 *   s1.send('hi'); // s2 also receives it
 */

import { WebSocket, WebSocketServer } from 'ws';

export class RoomManager {
  rooms = new Map();

  join(room, socket) {
    let set = this.rooms.get(room);
    if (!set) {
      set = new Set();
      this.rooms.set(room, set);
    }
    set.add(socket);
    socket.on('close', () => this.leave(room, socket));
  }

  leave(room, socket) {
    this.rooms.get(room)?.delete(socket);
  }

  broadcast(room, data) {
    for (const s of this.rooms.get(room) ?? []) {
      if (s.readyState === WebSocket.OPEN) s.send(data);
    }
  }
}

const rooms = new RoomManager();
const wss = new WebSocketServer({ port: 3000 });

wss.on('connection', (socket, req) => {
  const url = new URL(req.url ?? '/', 'http://x');
  const room = url.searchParams.get('room') ?? 'default';
  rooms.join(room, socket);
  socket.on('message', (raw) => rooms.broadcast(room, raw.toString()));
});

console.log('ws://localhost:3000?room=<name>');

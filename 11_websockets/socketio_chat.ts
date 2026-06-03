/**
 * socket.io chat — rooms, broadcast, disconnect.
 *
 * Differences from `ws`:
 *   - Auto-reconnect on the client.
 *   - Rooms built in: socket.join('room-1') -> io.to('room-1').emit(...)
 *   - Events instead of raw messages.
 *
 * Run: npx tsx 11_websockets/socketio_chat.ts
 */

import { createServer } from 'node:http';
import { Server } from 'socket.io';

const httpServer = createServer();
const io = new Server(httpServer, { cors: { origin: '*' } });

io.on('connection', (socket) => {
  console.log('[io] connect', socket.id);

  socket.on('join', (room: string) => {
    socket.join(room);
    io.to(room).emit('system', `${socket.id} joined ${room}`);
  });

  socket.on('msg', ({ room, text }: { room: string; text: string }) => {
    io.to(room).emit('msg', { from: socket.id, text });
  });

  socket.on('disconnect', () => console.log('[io] disconnect', socket.id));
});

httpServer.listen(3000, () => console.log('http://localhost:3000 (socket.io)'));

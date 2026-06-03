/**
 * Native WebSocket server with `ws` — echo.
 *
 * Run: npx tsx 11_websockets/ws_echo.ts
 * Test from a browser console:
 *   const s = new WebSocket('ws://localhost:3000');
 *   s.onmessage = (e) => console.log('<', e.data);
 *   s.onopen = () => s.send('hello');
 */

import { WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port: 3000 });

wss.on('connection', (socket, req) => {
  console.log('[ws] connect from', req.socket.remoteAddress);
  socket.on('message', (data) => {
    socket.send(`echo: ${data.toString()}`);
  });
  socket.on('close', () => console.log('[ws] disconnect'));
});

console.log('ws://localhost:3000');

/**
 * Auth on the WebSocket handshake.
 *
 * Two options:
 *   (a) Token in the URL query: ws://host/?token=...
 *   (b) Token in a cookie or Bearer header. Trickier from browsers.
 *
 * Verify on the HTTP upgrade BEFORE accepting the socket. Reject early.
 *
 * Run: npx tsx 11_websockets/auth_over_ws.ts
 */

import 'dotenv/config';
import { createServer } from 'node:http';
import { WebSocketServer } from 'ws';
import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET ?? 'dev-secret-not-for-prod';

// Issue a token for the demo so you don't need a full auth flow.
const demoToken = jwt.sign({ sub: 'demo-user' }, SECRET, { expiresIn: '5m' });
console.log('demo token:', demoToken);
console.log(`connect with: ws://localhost:3000/?token=${demoToken}`);

const server = createServer();
const wss = new WebSocketServer({ noServer: true });

server.on('upgrade', (req, socket, head) => {
  const url = new URL(req.url ?? '/', 'http://x');
  const token = url.searchParams.get('token') ?? '';
  try {
    const payload = jwt.verify(token, SECRET) as jwt.JwtPayload;
    wss.handleUpgrade(req, socket, head, (ws) => {
      wss.emit('connection', ws, req, payload);
    });
  } catch {
    socket.write('HTTP/1.1 401 Unauthorized\r\n\r\n');
    socket.destroy();
  }
});

wss.on('connection', (ws, _req, payload: jwt.JwtPayload) => {
  ws.send(`hello, ${payload.sub}`);
  ws.on('message', (m) => ws.send(`echo: ${m}`));
});

server.listen(3000, () => console.log('http://localhost:3000'));

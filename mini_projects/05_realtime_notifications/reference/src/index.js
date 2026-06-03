import { createServer } from 'node:http';
import { WebSocketServer } from 'ws';
import { createApp } from './app.js';
import { RoomManager } from './ws/manager.js';

const rooms = new RoomManager();
const app = createApp(rooms);
const server = createServer(app);
const wss = new WebSocketServer({ server });

wss.on('connection', (socket, req) => {
  const channel = new URL(req.url ?? '/', 'http://x').searchParams.get('channel') ?? 'default';
  rooms.join(channel, socket);
});

const port = Number(process.env.PORT ?? 3000);
server.listen(port, () => console.log(`http://localhost:${port} (ws on same port)`));

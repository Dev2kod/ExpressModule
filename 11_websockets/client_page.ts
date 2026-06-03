/**
 * Serves a tiny HTML page that connects to ws://localhost:3000 and echos.
 * Run this AFTER ws_echo.ts is already running on port 3000.
 *
 * Run: npx tsx 11_websockets/client_page.ts   (listens on 3001)
 * Then open: http://localhost:3001
 */

import express from 'express';

const app = express();

app.get('/', (_req, res) => {
  res.type('html').send(`
    <!doctype html>
    <html><head><title>ws client</title></head>
    <body>
      <h1>ws echo client</h1>
      <input id="msg" placeholder="message" />
      <button onclick="send()">send</button>
      <pre id="log"></pre>
      <script>
        const s = new WebSocket('ws://localhost:3000');
        const log = (t) => document.getElementById('log').textContent += t + '\\n';
        s.onopen = () => log('[open]');
        s.onmessage = (e) => log('< ' + e.data);
        s.onclose = () => log('[close]');
        function send() {
          const v = document.getElementById('msg').value;
          s.send(v); log('> ' + v);
        }
      </script>
    </body></html>
  `);
});

app.listen(3001, () => console.log('client at http://localhost:3001'));

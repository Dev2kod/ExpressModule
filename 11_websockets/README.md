# 11 — WebSockets

Real-time, bidirectional. Two libraries cover almost everything: `ws` (lean, native protocol) and `socket.io` (heavier, rooms + rebroadcast + auto-reconnect).

## Files (in order)

1. `ws_echo.js` — native `ws` server, accept + echo + disconnect.
2. `socketio_chat.js` — socket.io chat with rooms.
3. `client_page.js` — Express route serving an HTML+JS test client.
4. `connection_manager.js` — typed manager class for broadcasting across rooms.
5. `auth_over_ws.js` — verifying JWT on the upgrade handshake.

## Run them

```powershell
node 11_websockets/ws_echo.js             # then connect from a browser
node 11_websockets/socketio_chat.js
node 11_websockets/client_page.js         # open http://localhost:3000
node 11_websockets/auth_over_ws.js
```

## Then

- `node 11_websockets/exercises.js` once you complete the TODOs.
- Mini-project: **`mini_projects/05_realtime_notifications/`** — REST publish + WS subscribe.
- Next: `12_advanced_topics/`.

## Single-process state caveat

In-memory rooms and pub/sub work ONLY when there's one Node process. As soon as you autoscale, room state on Box A is invisible to subscribers on Box B. Solution: pub/sub via Redis (covered in mini-project 05's spec and ch 12's caching chapter).

## Further reading

- `ws`: https://github.com/websockets/ws
- socket.io: https://socket.io/docs/v4/

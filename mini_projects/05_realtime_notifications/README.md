# Mini-project 05 — Realtime Notifications

REST publish, WebSocket subscribe. One Node process, in-memory channel state. (Scaling note: real multi-instance setups need Redis pub/sub — out of scope here, mentioned at the end.)

## Acceptance criteria

- `POST /publish/:channel { text }` — broadcast `text` to all WS subscribers of `channel`. 201 `{ delivered: <n> }`.
- `GET /channels` — list channel names with subscriber counts.
- `WS /?channel=<name>` — open a WebSocket. Receive published messages as JSON `{ from: "rest", text }`.
- `GET /health`.

## Suggested layout

```
src/
├── index.js
├── app.js
├── ws/
│   └── manager.js        # RoomManager from ch 11
└── routes/
    ├── publish.js
    └── channels.js
```

## Run (the reference)

```powershell
cd reference
npm install
npm run dev
# subscribe (Browser console at any http page):
#   const s = new WebSocket('ws://localhost:3000/?channel=alerts')
#   s.onmessage = (e) => console.log(JSON.parse(e.data))
# publish:
curl -X POST http://localhost:3000/publish/alerts -H "content-type: application/json" -d "{\"text\":\"hi\"}"
```

## Scaling note

Once you run more than one Node process, subscribers connected to instance A won't see messages published to instance B. Fix: have each instance subscribe + publish via Redis (or NATS) — pub/sub is what those exist for.

## When you're done

- Did you clean up the room set when a socket disconnects? Otherwise it leaks forever.
- Did you handle "publish to a channel with no subscribers"? Return `0` delivered, not an error.
- What happens to the listen-only socket if you never send to it? (Probably nothing; but think about keepalive pings.)

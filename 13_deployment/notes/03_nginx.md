# nginx

## What it buys you

- **TLS termination** — Node can do TLS, but nginx is easier to operate and you offload CPU.
- **HTTP/2 to clients** — clients use HTTP/2; nginx proxies as HTTP/1.1 to Node, which is fine.
- **One port serving multiple apps** — host-based or path-based routing.
- **Static file serving** — much faster than `express.static`.
- **Connection coalescing** — protects Node from slow-loris attacks.
- **Gzip** — Node can do it, but nginx is faster and more battle-tested.

## What it doesn't

- **Load balancing across instances** — yes it can, but a real LB (HAProxy, cloud LB) is better for that.
- **Auto SSL renewal** — `certbot` handles it; just configure auto-restart.

## When you don't need it

- Behind a managed LB (AWS ALB, Cloudflare). The LB does TLS; ship Node behind it.
- Single-machine, dev-only stack.

## Tuning

```nginx
# Upload max size
client_max_body_size 10m;

# Proxy timeouts (large queries, file streams)
proxy_read_timeout 60s;
proxy_send_timeout 60s;

# Keepalive to upstream
upstream node_api {
    server 127.0.0.1:3000;
    keepalive 64;
}
```

## WebSocket

The Upgrade header must pass through:

```nginx
proxy_set_header Upgrade $http_upgrade;
proxy_set_header Connection "upgrade";
```

Easy to forget. WS will appear to work in dev (direct connect), then fail in prod (proxied).

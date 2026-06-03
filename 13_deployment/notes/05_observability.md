# Observability

Three pillars: **logs, metrics, traces.** You don't need to ship all three on day one. Logs first, metrics second.

## Logs

- **Structured JSON** — done. pino. (Ch 07, 12.)
- **Centralized** — ship to Datadog, Loki+Grafana, CloudWatch, Better Stack. Don't `ssh` to read logs.
- **Levels** — info for normal flow, warn for client errors, error for unexpected, fatal only for "the process should die."
- **Request ID** — already in every log line. Trace a request across many services.

## Metrics

- **What to measure first:**
  - `http_requests_total{method, route, status}` — counter
  - `http_request_duration_seconds` — histogram
  - `process_resident_memory_bytes` — gauge
- **`prom-client`** — ships counters/histograms/gauges, scraped by Prometheus.
- **Dashboards** — p50, p95, p99 latency; error rate; saturation (active requests / pool size).
- **Alerts** — page only on user impact (p99 > X, error rate > Y%, /health failing), not on resource warnings.

## Traces

- **OpenTelemetry** — instrument once, export to many backends.
- **When you need it:** multi-service systems where a slow page comes from one of five microservices. Single-service Node app: skip until later.

## The dashboards you actually want

1. RPS by status code.
2. Latency percentiles per route.
3. Error rate (5xx).
4. Active connections / pool usage.
5. Memory + CPU per instance.
6. Postgres: rows/sec, slow queries, connection count.
7. Redis: ops/sec, memory.

## On-call sanity

- Logs are searchable by request_id.
- The alert message tells you which dashboard to open.
- You can roll back the last deploy in one command without thinking.

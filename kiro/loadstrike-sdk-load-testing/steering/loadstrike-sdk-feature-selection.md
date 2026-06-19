---
inclusion: always
---

# LoadStrike Feature Selection

## Basic API Tests

Use a scenario with one or more steps and a load simulation.

Use rate-based simulations for requests per interval and constant simulations for concurrent copies.

## Traffic Mix

Use Traffic Mix on Business and Enterprise plans when one total workload should be split by weighted shares across multiple scenarios.

Example: 1000 rps total with weights 60, 30, 10 means approximately 600, 300, and 100 rps across three scenario lanes.

Do not implement this as three steps inside one scenario.

## Portal Reporting

Use portal reporting when the user wants online run history, graphs, and run comparison. Add reporting interval when the user wants realtime cadence such as every 5 seconds.

## Local Reports

Use local report formats when the user wants artifacts in the repository or CI output. Supported public formats include HTML, CSV, TXT, and Markdown.

## Reporting Sinks

Use reporting sinks on Business and Enterprise when the user wants realtime data in external systems:

- InfluxDB
- TimescaleDB
- Grafana Loki
- Datadog
- Splunk HEC
- OpenTelemetry Collector

## Accessibility And Browser Web Vitals

Use `LoadStrikeAccessibility` on Business and Enterprise plans for WCAG/axe/Lighthouse-style checks. It should run as a single check with no simulation by default. Add simulations only when the user explicitly wants load while running accessibility checks.

Use `LoadStrikeBrowserWebVitals` on Business and Enterprise plans for LCP, INP, CLS, FCP, and TTFB budgets. It should also run once by default unless load is requested.

## Event And Transaction Testing

Use cross-platform tracking when the business outcome completes downstream. Supported endpoint families include HTTP, gRPC, WebSocket, Kafka, RabbitMQ, NATS, Redis Streams, AWS SQS, Azure Event Hubs, Push Diffusion, and delegate-based streams.

Use matching selectors such as `header:X-Correlation-Id` or `json:$.trackingId`.

## Existing Traffic Observation

Use existing-traffic observation to listen to already-produced source and destination traffic for a duration. Do not attach load simulations.

## UI Load

Use Playwright or Selenium inside LoadStrike steps when the workflow requires a browser. Keep loads conservative unless the user has explicit browser-grid capacity.

## Cluster Runs

Use cluster settings only when the user needs distributed generation. Keep cluster IDs, node roles, target scenarios, and NATS settings explicit.

## Trace-To-Test Autopilot

Use Autopilot for safe starter scenarios from HAR, OpenTelemetry trace JSON, browser recordings, or source/destination message pairs. Check readiness and required bindings before building or running a generated scenario.

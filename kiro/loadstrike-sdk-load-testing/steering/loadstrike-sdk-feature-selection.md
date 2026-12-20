---
inclusion: always
---

# LoadStrike Feature Selection

## Plan Gates

- Free supports HTTP scenarios, simulations and standard local reports after account verification. Monthly usage limits and a minimum per run apply.
- Pro adds SDK thresholds, report finalizer controls, event transports, tracking selectors, source-only reporting, grouped correlation, Redis correlation, Traffic Mix, accessibility checks, Browser Web Vitals, gRPC, WebSocket, and Trace-To-Test Autopilot.
- Enterprise adds remote runner keys, portal reporting, reporting sinks, custom sinks, custom worker plugins, runtime policies, cluster/distributed execution, and advanced coordinator/agent controls.

## Basic API Tests

Use a scenario with one or more steps and a load simulation.

Use rate-based simulations for offered scenario starts per interval and constant simulations for concurrent copies.

## Traffic Mix

Use Traffic Mix on Pro and Enterprise plans when one total workload should be split by weighted shares across multiple scenarios.

At 1,000 offered scenario starts per second, shares of 60, 30 and 10 target 600, 300 and 100 starts respectively. Each invocation may make several requests.

Do not implement this as three steps inside one scenario.

## Portal Reporting

Use portal reporting on Enterprise when the user wants online run history, graphs, and run comparison. Add reporting interval when the user wants realtime cadence such as every 5 seconds.

## Local Reports

Use local report formats when the user wants artifacts in the repository or CI output. Supported public formats include HTML, CSV, TXT, and Markdown.

## Reporting Sinks

Use reporting sinks on Enterprise when the user wants realtime data in external systems:

- InfluxDB
- TimescaleDB
- Grafana Loki
- Datadog
- Splunk HEC
- OpenTelemetry Collector
- Prometheus remote write
- Amazon CloudWatch
- Dynatrace
- Elasticsearch and OpenSearch
- Kafka
- StatsD and DogStatsD
- New Relic
- Netdata-compatible StatsD
- JSONL file streaming
- Generic webhooks

## Accessibility And Browser Web Vitals

Use `LoadStrikeAccessibility` on Pro and Enterprise plans for WCAG/axe/Lighthouse-style checks. It should run as a single check with no simulation by default. Add simulations only when the user explicitly wants load while running accessibility checks.

Use `LoadStrikeBrowserWebVitals` on Pro and Enterprise plans for LCP, INP, CLS, FCP, and TTFB budgets. Prefer the built-in Playwright or Selenium collectors, use custom measured snapshots only when the user's harness already owns measurement, and run once by default unless load is requested.

## Event And Transaction Testing

Use cross-platform tracking when the business outcome completes downstream. Supported endpoint families include HTTP, gRPC, WebSocket, Kafka, RabbitMQ, NATS, Redis Streams, AWS SQS, Azure Event Hubs, Push Diffusion, and delegate-based streams. Prefer native gRPC/WebSocket options when the SDK can own the call directly, and use delegate callbacks when the project already has generated clients, authentication, service discovery, or message codecs.

Use matching selectors such as `header:X-Correlation-Id` or `json:$.trackingId`.

## Existing Traffic Observation

Use existing-traffic observation to listen to already-produced source and destination traffic for a duration. Do not attach load simulations.

## UI Load

Use Playwright or Selenium inside LoadStrike steps when the workflow requires a browser. Keep loads conservative unless the user has explicit browser-grid capacity.

## Cluster Runs

Use cluster settings on Enterprise only when the user needs distributed generation. Keep cluster IDs, node roles, target scenarios, and NATS settings explicit.

## Trace-To-Test Autopilot

Use Autopilot with a valid Pro or Enterprise runner key to generate starter scenarios from HAR, OpenTelemetry trace JSON, browser recordings, or source/destination message pairs. Check readiness and required bindings before building or running a generated scenario.

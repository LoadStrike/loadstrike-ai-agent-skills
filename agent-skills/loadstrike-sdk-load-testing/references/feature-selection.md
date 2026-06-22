# Feature Selection

Use this reference to select the correct LoadStrike feature before writing code.

## Plan Gates

- Free: basic HTTP scenarios, load simulations, thresholds, and local HTML/CSV/TXT/Markdown reports. Keep Free examples small because the plan has daily simulation-unit and scenario-code limits.
- Pro: all Free capabilities without Free usage limits, plus event transports, tracking selectors, source-only reporting, grouped correlation, Redis correlation, Traffic Mix, accessibility checks, Browser Web Vitals, gRPC, WebSocket, and Trace-To-Test Autopilot.
- Enterprise: all Pro capabilities, plus portal reporting, reporting sinks, custom reporting sinks, custom worker plugins, runtime policies, cluster/distributed execution, and advanced coordinator/agent controls.

## Scenarios And Steps

Use a scenario for an independently scheduled workload path, such as `checkout`, `search`, `account-lookup`, or `ui-login`.

Use steps for measured operations inside that path, such as `POST /orders`, `GET /orders/{id}`, `publish order`, `wait for completion`, or `login submit`.

Do not use steps to distribute 1000 rps into 600/300/100. That is a Traffic Mix.

## Load Simulations

| Simulation | Use when |
| --- | --- |
| `Inject` | Fixed request rate per interval for a duration |
| `InjectRandom` | Variable request rate between min and max |
| `RampingInject` | Increasing request rate over a ramp |
| `KeepConstant` | Fixed concurrent copies for a duration |
| `RampingConstant` | Gradually increasing concurrent copies |
| `Pause` | Quiet gap between phases |
| `IterationsForInject` | Rate-style simulation for a fixed iteration count |
| `IterationsForConstant` | Concurrency-style simulation for a fixed iteration count |

## Traffic Mix

Use Traffic Mix on Pro and Enterprise plans when one total load profile should be split across separate scenario lanes.

Example: 1000 rps total with weights 60, 30, and 10 sends roughly 600 rps, 300 rps, and 100 rps across three scenarios. Weights do not have to add to 100, but percentages are easiest to read.

Each lane remains a normal scenario with its own steps, thresholds, and reports. Portal data and sink events require Enterprise.

## Thresholds

Use thresholds for pass/fail gates:

- Scenario threshold: whole workload error rate, request count, latency, or throughput.
- Step threshold: one named operation latency or success rate.
- Metric threshold: custom counters and gauges registered by the scenario.

Avoid thresholds without acceptance criteria. If the user says "make it sensible", choose conservative defaults and label them as assumptions.

## Warm-Up

Use warm-up when the target system, HTTP connection pools, browser runtime, JIT, caches, or brokers need a short pre-measurement period before metrics count.

Disable warm-up only when the user explicitly wants cold-start behavior measured or the scenario is so short that warm-up would hide the behavior under test.

## Failure Controls

Use max fail count when a scenario should stop after repeated failures.

Use restart iteration on fail when each iteration is independent and retrying from the beginning is safer than continuing a partially completed business flow.

Use stop helpers when the scenario has enough evidence to end early or when an infrastructure failure should stop the current test.

## Custom Metrics

Use counters for event totals: retries, cache misses, downstream rejects, circuit-breaker opens.

Use gauges for latest values: queue depth, last latency from an external system, active session count.

Register metrics in init/setup when the SDK supports it, then update them inside steps or runtime policies.

## Reporting

Local report formats: HTML, CSV, TXT, Markdown.

Use portal reporting on Enterprise when the user wants online run history, graphs, and comparison between runs.

Use reporting interval when realtime reporting frequency matters, for example `WithReportingInterval(TimeSpan.FromSeconds(5))`, `withReportingInterval(5)`, or the language equivalent.

## Reporting Sinks

Enterprise observability sinks include:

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

Use sinks on Enterprise when the user wants LoadStrike realtime events and metrics in their own observability stack. Keep sink credentials in infra config or secrets.

## Accessibility Testing

Use `LoadStrikeAccessibility` on Pro and Enterprise plans when the user wants a WCAG/axe/Lighthouse-style accessibility check in the same SDK language as their performance tests.

Default shape:

- Create one accessibility scenario with the target URL and violation budgets.
- Run one check without load simulations and without warm-up.
- Return the URL plus violation details from the user's checker callback.
- Add load simulations only when the user explicitly asks to measure accessibility behavior under load.

Good use cases include pre-release accessibility gates, smoke checks for important pages, and CI checks that should produce LoadStrike reports without generating traffic volume.

## Browser Web Vitals

Use `LoadStrikeBrowserWebVitals` on Pro and Enterprise plans when the user wants browser quality budgets for LCP, INP, CLS, FCP, or TTFB.

Default shape:

- Create one browser Web Vitals scenario with an absolute URL and metric budgets.
- Prefer the built-in Playwright or Selenium browser collector helpers for LCP, INP, CLS, FCP, and TTFB measurement.
- Use a custom measured snapshot only when the user's harness already owns browser measurement or imports Lighthouse-derived values.
- Run once by default with no warm-up or load simulations.
- Add simulations only when the user explicitly asks for vitals under load.

## gRPC And WebSocket Endpoints

Use gRPC and WebSocket endpoint definitions on Pro and Enterprise plans when cross-platform tracking or protocol-specific workflows need these transports.

Rules:

- Use native endpoint options when the SDK can own the gRPC or WebSocket call directly.
- Use delegate callbacks when the project already has generated gRPC clients, service discovery, authentication, message codecs, or WebSocket helpers.
- Keep protocol client creation in setup/init or the user's test harness when possible.
- Use stable correlation fields or message metadata for tracking.
- Return concise success/failure details and avoid logging full payloads with secrets or PI data.
- Do not hand-roll protocol internals when the project already has generated gRPC clients or WebSocket helpers.

## Runtime Policies

Use runtime policies when the user needs cross-cutting behavior around scenarios or steps:

- allow or block scenario execution dynamically
- run setup/teardown checks around scenario execution
- observe step outcomes and stop early on domain-specific failure
- enforce project-specific runtime rules

Do not use runtime policies for normal request code that belongs in a step.

## Worker Plugins

Use worker plugins when the user wants custom data attached to the final run result or lifecycle hooks around worker/session execution.

Keep plugin output concise and avoid secrets or PI data.

## Config Loading

Use config loading when teams want shared runner settings, report settings, or infrastructure settings outside test code. Keep secrets in secret stores or CI variables, not committed config.

## Cross-Platform Tracking

Use tracking when a workflow starts in one system and completes in another:

- HTTP to Kafka
- HTTP to RabbitMQ
- HTTP or event source to gRPC
- WebSocket to HTTP or stream consumer
- Kafka to Redis Streams
- NATS to HTTP
- SQS to downstream event
- Azure Event Hubs workflows
- Push Diffusion or delegate-based custom streams

Use a stable tracking selector such as `header:X-Correlation-Id` or `json:$.trackingId` on both source and destination. If LoadStrike generates source traffic and no business identifier exists, use the documented LoadStrike trace-id injection option where supported.

## Existing-Traffic Observation

Use existing-traffic observation when LoadStrike should only listen to traffic already flowing through source and destination endpoints.

Rules:

- Configure source and destination as consume endpoints.
- Set the observation duration.
- Do not attach load simulations.
- Do not inject tracking fields into existing traffic.

## UI Load Testing

Use Playwright or Selenium inside LoadStrike steps when the business path requires a browser.

Rules:

- Launch shared browser/runtime resources in setup when possible.
- Create isolated browser contexts/pages per iteration when needed.
- Close contexts/pages and dispose the browser in cleanup.
- Use lower loads than API tests unless the user explicitly has browser-grid capacity.

## Clustered Runs

Use Enterprise cluster settings when load generation must be distributed across machines. Use NATS coordination settings documented by the SDK. Keep node counts, cluster IDs, and target scenarios explicit.

## Trace-To-Test Autopilot

Use Autopilot on Pro and Enterprise plans when the user has captured traces and wants a starter scenario.

Supported input types include HAR, OpenTelemetry trace JSON, browser recordings, and source/destination message pairs.

Rules:

- Supply a valid runner key in Autopilot options.
- Inspect readiness and readiness failures.
- Provide secret bindings, endpoint bindings, allowlists, base URL rewrite, and tracking selector as requested by readiness failures.
- Build and run the scenario only when readiness is `Ready`.
- Treat generated code as a starter. Review and tune thresholds, load, data setup, and cleanup.

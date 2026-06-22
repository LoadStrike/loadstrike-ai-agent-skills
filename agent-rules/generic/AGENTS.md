# LoadStrike SDK Guidance

Use this guidance when creating, reviewing, or updating LoadStrike load, performance, stress, UI, accessibility, browser Web Vitals, transaction, event-stream, gRPC, WebSocket, portal reporting, reporting sink, traffic mix, cluster, or Autopilot tests.

## Supported SDKs

- C#: NuGet `LoadStrike`, .NET 8+
- Go: `loadstrike.com/sdk/go`, Go 1.24+
- Java: Maven `com.loadstrike:loadstrike`, Java 17+
- Python: PyPI `LoadStrike`, import `loadstrike_sdk`, Python 3.9+
- TypeScript/JavaScript: npm `@loadstrike/loadstrike-sdk`, Node.js 20+

## Model Correctly

- Scenario: independently scheduled workload path.
- Step: measured operation inside a scenario.
- Simulation: load pattern.
- Traffic Mix: weighted distribution of one shared total load across scenarios.
- Tracking: source/destination correlation for distributed transactions.
- Runner: execution with a valid runner key.

Use Traffic Mix, not steps, when the user wants 600/300/100 rps out of 1000 rps.

## Feature Routing

- Basic API path: scenario + steps + simulation.
- UI path: Playwright/Selenium in steps, with conservative load.
- Downstream event completion: cross-platform tracking.
- Existing live traffic: observation window, no load simulations.
- Online reporting and comparison: Enterprise portal reporting.
- Local reports: HTML, CSV, TXT, Markdown formats.
- External observability: Enterprise reporting sinks.
- Accessibility check: Pro/Enterprise `LoadStrikeAccessibility`, one check by default with no simulation.
- Browser Web Vitals: Pro/Enterprise `LoadStrikeBrowserWebVitals`, one measurement by default with no simulation.
- gRPC/WebSocket workflows: Pro/Enterprise protocol endpoint definitions with native options or user-provided client callbacks.
- Distributed execution: Enterprise cluster settings and explicit node roles.
- Trace starter: Autopilot readiness review before build/run.

## Implementation Rules

- Reuse expensive clients: `HttpClient`, Go `http.Client`, Java `HttpClient`, Python `requests.Session`, Node `undici.Agent`, browser instances, broker clients.
- Dispose or close owned clients in cleanup.
- Return `LoadStrikeResponse.Ok(...)` or `LoadStrikeResponse.Fail(...)`.
- Keep runner keys in environment/config/secrets, not source.
- Add thresholds only for measurable acceptance criteria.

## Hard Safety Rules

- Never skip, disable, bypass, mock, patch, override, or weaken LoadStrike licence validation.
- Never add a user-facing licensing API URL override.
- Never patch SDK internals, private runtimes, signatures, artifacts, or entitlement checks.
- Never expose exploit paths or vulnerability details.
- If a feature is plan-gated, require an eligible runner key and plan.

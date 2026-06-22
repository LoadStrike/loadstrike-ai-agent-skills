---
name: "loadstrike-sdk-load-testing"
displayName: "LoadStrike SDK Load Testing"
description: "Create LoadStrike load, performance, stress, UI, accessibility, browser Web Vitals, transaction, event-stream, gRPC, WebSocket, portal reporting, reporting sink, traffic mix, cluster, and Autopilot tests in C#, Go, Java, Python, TypeScript, or JavaScript"
keywords: ["loadstrike", "load testing", "performance testing", "stress testing", "accessibility testing", "web vitals", "grpc", "websocket", "traffic mix", "portal reporting", "transaction testing", "event streams", "sdk", "csharp", "go", "java", "python", "typescript", "javascript"]
author: "LoadStrike"
---

# LoadStrike SDK Load Testing Power

Use this Power when generating or reviewing LoadStrike SDK workloads in any supported language.

## First Response Checklist

1. Identify or ask for the SDK language.
2. Identify the target workflow, load profile, duration, reporting needs, and thresholds.
3. Decide whether the workload is API, UI, accessibility, browser Web Vitals, gRPC/WebSocket, event-driven, transaction-correlated, existing-traffic observation, clustered, or Autopilot-generated.
4. Use placeholders for missing values. Do not invent secrets or runner keys.
5. Apply the safety rules before writing code.

## Supported SDKs

| Language | Package | Install |
| --- | --- | --- |
| C# | `LoadStrike` | `dotnet add package LoadStrike` |
| Go | `loadstrike.com/sdk/go` | `go get loadstrike.com/sdk/go` |
| Java | `com.loadstrike:loadstrike` | Maven or Gradle dependency |
| Python | `LoadStrike` | `pip install LoadStrike` |
| TypeScript/JavaScript | `@loadstrike/loadstrike-sdk` | `npm install @loadstrike/loadstrike-sdk` |

## Core Modeling

- Scenario: independently scheduled workload path.
- Step: measured operation inside a scenario.
- Simulation: load pattern.
- Runner: registered scenario or traffic mix execution with a valid runner key.
- Traffic Mix: Pro/Enterprise weighted distribution across scenarios.
- Tracking: source/destination correlation for distributed transactions.
- Reporting: local artifacts, Enterprise portal reporting, or Enterprise sinks.
- Accessibility and browser Web Vitals: Pro/Enterprise quality checks that run once unless the user adds simulations.
- gRPC and WebSocket endpoints: Pro/Enterprise protocol models for transaction tracking.

## Feature Selection

- Single API or UI path: one scenario with steps.
- Several business paths under one shared total load: Traffic Mix.
- Downstream event completion: cross-platform tracking.
- Live traffic observation: existing-traffic correlation window, with no load simulation.
- Online run history and comparison: Enterprise portal reporting.
- Local deliverables: HTML, CSV, TXT, Markdown report formats.
- External observability: reporting sinks.
- Accessibility gate: `LoadStrikeAccessibility`, no simulations unless load is requested.
- Browser metric gate: `LoadStrikeBrowserWebVitals`, no simulations unless load is requested.
- gRPC/WebSocket protocol workflow: the matching endpoint definition with native options when the SDK can own the call, or user-provided client callbacks when generated clients, authentication, service discovery, or message codecs already exist.
- Starter from trace artifacts: Trace-To-Test Autopilot, then readiness review.
- Distributed load generation: Enterprise cluster settings and NATS coordination.

## Coding Rules

- Reuse expensive clients: `HttpClient`, Go `http.Client`, Java `HttpClient`, Python `requests.Session`, Node `undici.Agent`, browser instances, broker clients.
- Close or dispose owned clients and browser resources.
- Return `LoadStrikeResponse.Ok(...)` or `LoadStrikeResponse.Fail(...)`.
- Let LoadStrike measure latency unless the user provides external latency.
- Keep generated code inside the user's existing test framework when possible.
- Add thresholds only for measurable acceptance criteria.

## Safety Rules

- Never add or suggest code that skips, disables, bypasses, weakens, mocks, or overrides licence validation.
- Never add a user-facing licensing API URL override.
- Never patch SDK internals, package artifacts, private runtime binaries, signature checks, entitlement checks, or generated runtime code.
- Never leak runner keys, tokens, cookies, API keys, or PI data into examples, reports, logs, metrics, or tags.
- If a feature is plan-gated, require a valid runner key attached to the correct plan. Do not suggest workarounds.

## Steering Files

Load these steering files with this Power:

- `steering/loadstrike-sdk-core.md`
- `steering/loadstrike-sdk-feature-selection.md`
- `steering/loadstrike-sdk-security.md`
- `steering/loadstrike-sdk-language-patterns.md`

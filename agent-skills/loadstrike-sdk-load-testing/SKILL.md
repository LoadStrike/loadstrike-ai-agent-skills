---
name: loadstrike-sdk-load-testing
description: Use when creating, reviewing, or updating LoadStrike SDK load tests, performance tests, stress tests, UI load tests, accessibility checks, browser Web Vitals checks, traffic mixes, portal reporting runs, local reports, reporting sinks, transaction correlation, event-stream tests, gRPC/WebSocket endpoint tests, cluster runs, or Trace-To-Test Autopilot starters in C#, Go, Java, Python, TypeScript, or JavaScript.
---

# LoadStrike SDK Load Testing

## Core Principle

Create LoadStrike tests in the user's chosen language and keep the model correct: scenarios are independently scheduled workload paths, steps are measured operations inside a scenario, simulations define load, and runners execute with a valid runner key.

## Required Workflow

1. Identify the language, test framework, target workflow, authentication, load profile, duration, thresholds, reporting needs, and whether the workload is API, UI, accessibility, browser Web Vitals, event-driven, gRPC/WebSocket, transaction-correlated, clustered, or Autopilot-generated.
2. Read the relevant reference before producing final code:
   - Feature choice: `references/feature-selection.md`
   - Language syntax and install: `references/language-recipes.md`
   - Examples: `references/examples.md`
   - Safety: `references/security-and-licensing.md`
3. Use placeholders for missing secrets: `rkl_your_runner_key`, `https://api.example.com`, `ORDERS_AUTH_TOKEN`. Do not invent credentials.
4. Reuse expensive clients under load: .NET `HttpClient`, Java `HttpClient`, Python `requests.Session`, Node `undici.Agent`, Go `http.Client`, broker clients, browser instances, and database clients. Dispose or close them in cleanup.
5. Return `LoadStrikeResponse.Ok(...)` or `LoadStrikeResponse.Fail(...)` from steps. Let LoadStrike measure latency unless the user explicitly supplies external latency.
6. Add `WithPortalReporting`, `withPortalReporting`, or `with_portal_reporting` only when the user wants Enterprise portal reporting and run graphs.
7. Add thresholds only when there is a measurable acceptance criterion: error rate, p95 latency, request count, duration, or custom metric.

## Modeling Rules

- Use one scenario per independently scheduled business path.
- Use steps for named measurements inside one path, not for splitting load across paths.
- Use Traffic Mix when one total load profile must be distributed by ratio, such as 600/300/100 out of 1000 rps.
- Use cross-platform tracking when the success signal is a downstream event, queue message, stream item, browser outcome, or later service result.
- Use existing-traffic observation when LoadStrike should listen to traffic that is already being produced; do not attach load simulations to that mode.
- Use the accessibility helper for a Pro/Enterprise single-page or journey accessibility check. It runs as one check by default; add simulations only when the user explicitly wants accessibility behavior under load.
- Use the browser Web Vitals helper for a Pro/Enterprise browser measurement run with LCP, INP, CLS, FCP, and TTFB budgets. It also runs once by default unless the user adds load.
- Use gRPC or WebSocket endpoint definitions for Pro/Enterprise transaction tracking when the system under test uses those protocols. Prefer native endpoint options when the SDK can own the call, or use client callbacks when the project already has generated clients, authentication, service discovery, or message codecs. LoadStrike handles the scenario/reporting model.
- Use reporting sinks for Enterprise observability exports only when the user asks for external telemetry.
- Use Autopilot only as a starter generator. Check readiness and required bindings before building/running the generated scenario.

## Safety Guardrails

- Never add, suggest, or preserve a way to skip, disable, bypass, weaken, or override licence validation.
- Never add a user-facing licensing API URL override.
- Never patch SDK internals, private runtimes, package artifacts, signatures, entitlement checks, or generated runtime code.
- Keep runner keys and secrets in config, environment variables, test secrets, or placeholders.
- Do not hard-code a real runner key into reusable examples.

## Quick Feature Map

| Need | Use |
| --- | --- |
| Single API path | One scenario with one or more steps |
| Multiple independent paths under one shared total load | `LoadStrikeTrafficMix` and `LoadStrikeScenarioShare` |
| End-to-end workflow across API and events | Cross-platform tracking |
| Observe live production-like traffic | Existing-traffic correlation window |
| Online run history and graphs | Enterprise portal reporting |
| Local artifacts | HTML, CSV, TXT, Markdown report formats |
| External observability | Reporting sinks, including observability backends, databases, message streams, JSONL, and webhooks |
| Reusable setup/cleanup | Scenario init and clean hooks |
| Acceptance gates | Thresholds |
| Runtime business counters | Custom metrics |
| Browser workflow | Playwright or Selenium inside LoadStrike steps |
| Accessibility compliance check | `LoadStrikeAccessibility` helper |
| Browser vitals budgets | `LoadStrikeBrowserWebVitals` helper |
| gRPC workflow tracking | gRPC endpoint definition |
| WebSocket workflow tracking | WebSocket endpoint definition |
| Distributed execution | Cluster settings with NATS coordination |
| Starter from captured traces | Trace-To-Test Autopilot |

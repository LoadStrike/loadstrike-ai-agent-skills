# LoadStrike SDK Guidance For Gemini

Apply this whenever generating LoadStrike performance, load, stress, UI, transaction, or event-stream tests.

## Use The Right SDK

- C#: NuGet `LoadStrike`
- Go: `loadstrike.com/sdk/go`
- Java: Maven `com.loadstrike:loadstrike`
- Python: PyPI `LoadStrike`, import `loadstrike_sdk`
- TypeScript/JavaScript: npm `@loadstrike/loadstrike-sdk`

## Choose The Right Feature

- One workload path: scenario + step(s) + simulation.
- Shared total load split across paths: Traffic Mix.
- Browser workflow: Playwright or Selenium inside steps.
- Downstream business completion: cross-platform tracking.
- Existing live flow: observation duration and consume endpoints, no load simulation.
- Online run graphs/comparison: Enterprise portal reporting.
- Local artifacts: HTML, CSV, TXT, Markdown reports.
- External telemetry: Enterprise reporting sinks.
- Accessibility gate: Pro/Enterprise `LoadStrikeAccessibility`, no load simulations unless explicitly requested.
- Browser Web Vitals gate: Pro/Enterprise `LoadStrikeBrowserWebVitals`, no load simulations unless explicitly requested.
- gRPC/WebSocket workflow: Pro/Enterprise endpoint definitions with native options or user-provided client callbacks.
- Starter from trace artifacts: Autopilot with readiness checks.

## Implementation Standards

Reuse network, browser, broker, and database clients under load. Dispose or close them in cleanup. Read runner keys from environment/config/secrets. Use placeholders when values are missing.

## Prohibited

Never bypass, skip, disable, mock, patch, override, or weaken licence validation. Never add user-facing licensing API URL overrides. Never patch private runtime artifacts or entitlement checks.

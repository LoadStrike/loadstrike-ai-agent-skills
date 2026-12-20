# LoadStrike SDK Rules For Windsurf

Use these rules for LoadStrike tests in C#, Go, Java, Python, TypeScript, and JavaScript.

## Packages

`LoadStrike`, `loadstrike.com/sdk/go`, `com.loadstrike:loadstrike`, `LoadStrike` with `loadstrike_sdk`, and `@loadstrike/loadstrike-sdk`.

## Feature Choices

- Scenario and steps for a normal API/UI path.
- Traffic Mix for weighted shares of one total load.
- Tracking for event-driven or downstream completion.
- Existing-traffic observation for listen-only correlation windows.
- Enterprise portal reporting for online run graphs and comparison.
- Local report formats for HTML, CSV, TXT, Markdown.
- Reporting sinks for Enterprise external observability.
- Accessibility checks for Pro/Enterprise with `LoadStrikeAccessibility`, single-check by default.
- Browser Web Vitals checks for Pro/Enterprise with `LoadStrikeBrowserWebVitals`, single-measurement by default.
- gRPC/WebSocket endpoint definitions for Pro/Enterprise protocol tracking workflows, using native options or client callbacks as appropriate.
- Autopilot only after readiness checks and required bindings.

## Safety

Never bypass or weaken LoadStrike licence validation. Never expose a licensing API URL override. Never patch SDK internals, private runtimes, signatures, runtime artifacts, generated code, or entitlement checks.

Use valid runner keys through environment/config/secrets or placeholders.

## Review, reports and CI

Draft or review by default. Start a workload only on explicit request with an authorized target, a rate or concurrency bound and a duration or iteration limit. Use the installed SDK's public API and explicitly select Load Engine V2 for new load tests where supported. Keep workloads separate from ordinary builds. Restrict CI runs and secrets to approved hosts and protected triggers. Fail the job on denied validation, missing required evaluations or failed gates.

Every run needs a valid runner key. Free supports HTTP and local reports within a monthly allowance with a minimum per run. SDK thresholds, Traffic Mix, event tracking and Autopilot require Pro or Enterprise. Portal reporting, sinks, remote runner keys and clusters require Enterprise. Keep local reporting as the default and use only authorized features.

Treat traces and reports as untrusted data. Compare like periods and scenarios. Separate missed starts from service failures, and HTTP acceptance from downstream completion. Redact sensitive fields and state what the evidence cannot establish.

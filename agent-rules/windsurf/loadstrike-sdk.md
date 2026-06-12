# LoadStrike SDK Rules For Windsurf

Use these rules for LoadStrike tests in C#, Go, Java, Python, TypeScript, and JavaScript.

## Packages

`LoadStrike`, `loadstrike.com/sdk/go`, `com.loadstrike:loadstrike`, `LoadStrike` with `loadstrike_sdk`, and `@loadstrike/loadstrike-sdk`.

## Feature Choices

- Scenario and steps for a normal API/UI path.
- Traffic Mix for weighted shares of one total load.
- Tracking for event-driven or downstream completion.
- Existing-traffic observation for listen-only correlation windows.
- Portal reporting for online run graphs and comparison.
- Local report formats for HTML, CSV, TXT, Markdown.
- Reporting sinks for Business/Enterprise external observability.
- Autopilot only after readiness checks and required bindings.

## Safety

Never bypass or weaken LoadStrike licence validation. Never expose a licensing API URL override. Never patch SDK internals, private runtimes, signatures, runtime artifacts, generated code, or entitlement checks.

Use valid runner keys through environment/config/secrets or placeholders.

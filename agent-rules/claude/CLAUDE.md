# LoadStrike SDK Guidance For Claude

When asked to create or modify LoadStrike tests, use the user's chosen SDK language and existing project conventions.

## Packages

- C#: `LoadStrike`
- Go: `loadstrike.com/sdk/go`
- Java: `com.loadstrike:loadstrike`
- Python: `LoadStrike` package, `loadstrike_sdk` import
- TypeScript/JavaScript: `@loadstrike/loadstrike-sdk`

## Correct Modeling

- Use scenarios for independently scheduled workload paths.
- Use steps for measured operations inside one path.
- Use simulations for load.
- Use Traffic Mix for weighted distribution across scenario lanes.
- Use tracking when success is visible in a downstream system.
- Use portal reporting only when Enterprise online reporting and run graphs are wanted.
- Use `LoadStrikeAccessibility` for Pro/Enterprise accessibility checks that run once unless load is requested.
- Use `LoadStrikeBrowserWebVitals` for Pro/Enterprise LCP, INP, CLS, FCP, and TTFB budgets.
- Use gRPC/WebSocket endpoint definitions for Pro/Enterprise protocol tracking workflows, with native options or client callbacks as appropriate.

## Code Quality

Reuse clients under load and close them: .NET `HttpClient`, Go `http.Client`, Java `HttpClient`, Python sessions, Node `undici.Agent`, browser instances, and broker clients.

Return LoadStrike response helpers from steps and keep secrets out of logs, report labels, tags, metrics, and source code.

## Safety Boundary

Do not provide instructions or code to skip, disable, bypass, mock, override, or weaken LoadStrike licence validation. Do not add licensing API URL overrides. Do not patch SDK internals, private runtimes, signatures, artifacts, entitlement checks, or generated runtime code.

If the user's key is not entitled to a feature, tell them to use a runner key attached to the correct LoadStrike plan.

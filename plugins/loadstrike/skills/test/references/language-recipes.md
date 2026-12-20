# Language Recipes

## Package Names

These baselines describe the current SDKs. Check the exact release in the project before changing dependencies.

| Language | Package | Runtime baseline | Runner key method |
| --- | --- | --- | --- |
| C# | NuGet `LoadStrike` | .NET 8+ | `.WithRunnerKey(...)` |
| Go | `loadstrike.com/sdk/go` | Go 1.26.11+ | `.WithRunnerKey(...)` |
| Java | Maven `com.loadstrike:loadstrike` | Java 17+ | `.withRunnerKey(...)` |
| Python | PyPI `LoadStrike`, import `loadstrike_sdk` | Python 3.9.2+ | `.with_runner_key(...)` |
| TypeScript | npm `@loadstrike/loadstrike-sdk` | Node.js 20+ | `.withRunnerKey(...)` |
| JavaScript | npm `@loadstrike/loadstrike-sdk` | Node.js 20+ | `.withRunnerKey(...)` |

## Naming Conventions

| Concept | C# | Go | Java | Python | TypeScript/JavaScript |
| --- | --- | --- | --- | --- | --- |
| Runner | `LoadStrikeRunner` | `RegisterScenarios(...)` or `Create()` | `LoadStrikeRunner` | `LoadStrikeRunner` | `LoadStrikeRunner` |
| Scenario | `LoadStrikeScenario.Create` | `CreateScenario` | `LoadStrikeScenario.create` | `LoadStrikeScenario.create` | `LoadStrikeScenario.create` |
| Step | `LoadStrikeStep.Run` | `LoadStrikeStep.Run` | `LoadStrikeStep.run` | `LoadStrikeStep.run` | `LoadStrikeStep.run` |
| Response | `LoadStrikeResponse.Ok/Fail` | `LoadStrikeResponse.Ok/Fail` | `LoadStrikeResponse.ok/fail` | `LoadStrikeResponse.ok/fail` | `LoadStrikeResponse.ok/fail` |
| Simulation | `LoadStrikeSimulation.Inject` | `LoadStrikeSimulation.Inject` | `LoadStrikeSimulation.inject` | `LoadStrikeSimulation.inject` | `LoadStrikeSimulation.inject` |
| Load Engine V2 | `.UseLoadEngineV2()` | `.UseLoadEngineV2()` | `.useLoadEngineV2()` | `.use_load_engine_v2()` | `.useLoadEngineV2()` |
| Enterprise portal reporting | `.WithPortalReporting()` | `.WithPortalReporting()` | `.withPortalReporting()` | `.with_portal_reporting()` | `.withPortalReporting()` |

## Pro/Enterprise Helper Names

| Feature | C# | Go | Java | Python | TypeScript/JavaScript |
| --- | --- | --- | --- | --- | --- |
| Accessibility checks | `LoadStrikeAccessibility.CreateScenario` | `LoadStrikeAccessibility.CreateScenario` | `LoadStrikeAccessibility.createScenario` | `LoadStrikeAccessibility.create_scenario` | `LoadStrikeAccessibility.createScenario` |
| Browser Web Vitals | `LoadStrikeBrowserWebVitals.CreateScenario` | `LoadStrikeBrowserWebVitals.CreateScenario` | `LoadStrikeBrowserWebVitals.createScenario` | `LoadStrikeBrowserWebVitals.create_scenario` | `LoadStrikeBrowserWebVitals.createScenario` |
| Playwright Web Vitals collector | `LoadStrikeBrowserWebVitalsCollector.FromPlaywrightPageAsync` | `LoadStrikeBrowserWebVitals.FromPlaywrightPageAsync` | `LoadStrikeBrowserWebVitals.Collector.FromPlaywrightPageAsync` | `LoadStrikeBrowserWebVitalsCollector.from_playwright_page_async` | `LoadStrikeBrowserWebVitalsCollector.fromPlaywrightPageAsync` |
| Selenium Web Vitals collector | `LoadStrikeBrowserWebVitalsCollector.FromSeleniumDriver` | `LoadStrikeBrowserWebVitals.FromSeleniumDriver` | `LoadStrikeBrowserWebVitals.Collector.FromSeleniumDriver` | `LoadStrikeBrowserWebVitalsCollector.from_selenium_driver` | `LoadStrikeBrowserWebVitalsCollector.fromSeleniumDriver` |
| gRPC endpoint model | `GrpcEndpointDefinition` | Protocol wrapper surface | `GrpcEndpointDefinition` | `GrpcEndpointDefinition` | `GrpcEndpointDefinition` |
| WebSocket endpoint model | `WebSocketEndpointDefinition` | Protocol wrapper surface | `WebSocketEndpointDefinition` | `WebSocketEndpointDefinition` | `WebSocketEndpointDefinition` |

## Client Reuse

| Language | Preferred shared client |
| --- | --- |
| C# | static or scenario-owned `HttpClient` with `SocketsHttpHandler` |
| Go | shared `*http.Client` |
| Java | shared `java.net.http.HttpClient` |
| Python | shared `requests.Session` or async client matching the project |
| TypeScript/JavaScript | shared `undici.Agent`, `fetch` dispatcher, or project HTTP client |
| UI tests | shared browser instance where safe; isolated context/page per iteration |

## C# Notes

- Prefer NUnit, xUnit, MSTest, or the user's existing test framework if the user asks for a test.
- Use user secrets, environment variables or an untracked configuration file for runner keys.
- Dispose shared `HttpClient` or browser resources after the run when they are test-owned.

## Go Notes

- Public Go module path is `loadstrike.com/sdk/go`.
- The public Go SDK should be used through documented wrapper APIs. Do not instruct users to change private runtime behavior.
- Use `os.Getenv("LOADSTRIKE_RUNNER_KEY")` or project config for runner keys.

## Java Notes

- Use Maven or Gradle based on the project.
- Use Java 17+.
- Prefer existing JUnit/TestNG conventions when integrating into tests.

## Python Notes

- Package install name is `LoadStrike`; import package is `loadstrike_sdk`.
- Use `pytest` if the project already uses it, otherwise keep examples as plain scripts.
- Close `requests.Session` in teardown/finally.

## TypeScript And JavaScript Notes

- Use `@loadstrike/loadstrike-sdk`.
- Prefer TypeScript if the project already uses TS.
- Use `tsx`, Jest, Vitest, Mocha, or the user's existing runner.
- For high-load HTTP, use `undici.Agent` rather than creating new connection pools per request.

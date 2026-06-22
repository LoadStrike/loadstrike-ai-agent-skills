---
inclusion: always
---

# LoadStrike Language Patterns

## C#

- Package: `LoadStrike`
- Runner key: `.WithRunnerKey(...)`
- Portal: `.WithPortalReporting()`
- Pro quality helpers: `LoadStrikeAccessibility.CreateScenario`, `LoadStrikeBrowserWebVitals.CreateScenario`
- Web Vitals collectors: `LoadStrikeBrowserWebVitalsCollector.FromPlaywrightPageAsync`, `LoadStrikeBrowserWebVitalsCollector.FromSeleniumDriver`
- Protocol endpoint models: `GrpcEndpointDefinition`, `WebSocketEndpointDefinition`
- Prefer `HttpClient` reuse and disposal.

## Go

- Package: `loadstrike.com/sdk/go`
- Runner key: `.WithRunnerKey(...)`
- Portal: `.WithPortalReporting()`
- Pro quality helpers: `LoadStrikeAccessibility.CreateScenario`, `LoadStrikeBrowserWebVitals.CreateScenario`
- Web Vitals collectors: `LoadStrikeBrowserWebVitals.FromPlaywrightPageAsync`, `LoadStrikeBrowserWebVitals.FromSeleniumDriver`
- Use the public wrapper API only. Do not modify private runtime behavior.

## Java

- Package: `com.loadstrike:loadstrike`
- Runner key: `.withRunnerKey(...)`
- Portal: `.withPortalReporting()`
- Pro quality helpers: `LoadStrikeAccessibility.createScenario`, `LoadStrikeBrowserWebVitals.createScenario`
- Web Vitals collectors: `LoadStrikeBrowserWebVitals.Collector.FromPlaywrightPageAsync`, `LoadStrikeBrowserWebVitals.Collector.FromSeleniumDriver`
- Protocol endpoint models: `GrpcEndpointDefinition`, `WebSocketEndpointDefinition`
- Use Java 17+ and the project's existing JUnit/TestNG style.

## Python

- Package install: `pip install LoadStrike`
- Import: `loadstrike_sdk`
- Runner key: `.with_runner_key(...)`
- Portal: `.with_portal_reporting()`
- Pro quality helpers: `LoadStrikeAccessibility.create_scenario`, `LoadStrikeBrowserWebVitals.create_scenario`
- Web Vitals collectors: `LoadStrikeBrowserWebVitalsCollector.from_playwright_page_async`, `LoadStrikeBrowserWebVitalsCollector.from_selenium_driver`
- Protocol endpoint models: `GrpcEndpointDefinition`, `WebSocketEndpointDefinition`
- Close `requests.Session` or async clients.

## TypeScript And JavaScript

- Package: `@loadstrike/loadstrike-sdk`
- Runner key: `.withRunnerKey(...)`
- Portal: `.withPortalReporting()`
- Pro quality helpers: `LoadStrikeAccessibility.createScenario`, `LoadStrikeBrowserWebVitals.createScenario`
- Web Vitals collectors: `LoadStrikeBrowserWebVitalsCollector.fromPlaywrightPageAsync`, `LoadStrikeBrowserWebVitalsCollector.fromSeleniumDriver`
- Protocol endpoint models: `GrpcEndpointDefinition`, `WebSocketEndpointDefinition`
- Prefer `undici.Agent` or the project's shared HTTP client under high load.

---
inclusion: always
---

# LoadStrike Language Patterns

## C#

- Package: `LoadStrike`
- Runner key: `.WithRunnerKey(...)`
- Portal: `.WithPortalReporting()`
- Business quality helpers: `LoadStrikeAccessibility.CreateScenario`, `LoadStrikeBrowserWebVitals.CreateScenario`
- Protocol endpoint models: `GrpcEndpointDefinition`, `WebSocketEndpointDefinition`
- Prefer `HttpClient` reuse and disposal.

## Go

- Package: `loadstrike.com/sdk/go`
- Runner key: `.WithRunnerKey(...)`
- Portal: `.WithPortalReporting()`
- Business quality helpers: `LoadStrikeAccessibility.CreateScenario`, `LoadStrikeBrowserWebVitals.CreateScenario`
- Use the public wrapper API only. Do not modify private runtime behavior.

## Java

- Package: `com.loadstrike:loadstrike`
- Runner key: `.withRunnerKey(...)`
- Portal: `.withPortalReporting()`
- Business quality helpers: `LoadStrikeAccessibility.createScenario`, `LoadStrikeBrowserWebVitals.createScenario`
- Protocol endpoint models: `GrpcEndpointDefinition`, `WebSocketEndpointDefinition`
- Use Java 17+ and the project's existing JUnit/TestNG style.

## Python

- Package install: `pip install LoadStrike`
- Import: `loadstrike_sdk`
- Runner key: `.with_runner_key(...)`
- Portal: `.with_portal_reporting()`
- Business quality helpers: `LoadStrikeAccessibility.create_scenario`, `LoadStrikeBrowserWebVitals.create_scenario`
- Protocol endpoint models: `GrpcEndpointDefinition`, `WebSocketEndpointDefinition`
- Close `requests.Session` or async clients.

## TypeScript And JavaScript

- Package: `@loadstrike/loadstrike-sdk`
- Runner key: `.withRunnerKey(...)`
- Portal: `.withPortalReporting()`
- Business quality helpers: `LoadStrikeAccessibility.createScenario`, `LoadStrikeBrowserWebVitals.createScenario`
- Protocol endpoint models: `GrpcEndpointDefinition`, `WebSocketEndpointDefinition`
- Prefer `undici.Agent` or the project's shared HTTP client under high load.

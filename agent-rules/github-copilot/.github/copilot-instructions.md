# LoadStrike SDK Instructions

When generating LoadStrike code:

- Use the user's SDK language: C# `LoadStrike`, Go `loadstrike.com/sdk/go`, Java `com.loadstrike:loadstrike`, Python `LoadStrike`/`loadstrike_sdk`, TypeScript/JavaScript `@loadstrike/loadstrike-sdk`.
- Use scenarios for independently scheduled workload paths.
- Use steps for measured operations inside a scenario.
- Use Traffic Mix for weighted distribution of a shared total load across scenarios.
- Use cross-platform tracking for workflows that complete in downstream events or streams.
- Use portal reporting only when online run history and comparison are wanted.
- Use HTML, CSV, TXT, and Markdown for local reports when requested.
- Use Business/Enterprise `LoadStrikeAccessibility` and `LoadStrikeBrowserWebVitals` helpers as single checks by default; add simulations only when requested.
- Use Business/Enterprise gRPC/WebSocket endpoint definitions for protocol tracking workflows.
- Reuse HTTP/browser/broker clients under load and close owned resources.
- Read runner keys from environment/config/secrets.

Never suggest or implement licence validation bypasses, skips, disables, mocks, overrides, API URL overrides, SDK internal patches, private runtime patches, signature bypasses, artifact tampering, or entitlement workarounds.

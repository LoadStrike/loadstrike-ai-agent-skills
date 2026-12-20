---
inclusion: always
---

# LoadStrike SDK Core

Use this steering file for every LoadStrike SDK task.

## Supported Languages

- C# with NuGet `LoadStrike`
- Go with `loadstrike.com/sdk/go`
- Java with Maven artifact `com.loadstrike:loadstrike`
- Python with PyPI package `LoadStrike` and import `loadstrike_sdk`
- TypeScript or JavaScript with npm package `@loadstrike/loadstrike-sdk`

## Core Model

- Scenarios are independently scheduled workload paths.
- Steps are named measured operations inside a scenario.
- Load simulations define offered scenario starts, concurrency, duration, ramping, randomness, pauses, or fixed iterations.
- Runners register scenarios or traffic mixes, apply runner configuration, and execute with a valid runner key.
- Results include scenario stats, step stats, thresholds, metrics, generated reports, and sink status.

## Default Implementation Pattern

1. Reuse expensive clients.
2. Put one real business operation in each named step.
3. Return success/failure through LoadStrike response helpers.
4. Add load simulations or Traffic Mix.
5. Add runner key from environment/config.
6. Use local reports by default. Require Pro or Enterprise for SDK thresholds.
7. Dispose resources.

## Do Not

- Do not split load with steps.
- Do not create a new HTTP client per request.
- Do not hard-code real secrets.
- Do not invent package names or methods.

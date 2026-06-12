# LoadStrike SDK Rules

Apply these rules when creating or modifying LoadStrike load tests.

## Use Correct Surfaces

- C#: `LoadStrike`
- Go: `loadstrike.com/sdk/go`
- Java: `com.loadstrike:loadstrike`
- Python: `LoadStrike` / `loadstrike_sdk`
- TypeScript/JavaScript: `@loadstrike/loadstrike-sdk`

## Model

Scenario = independent workload path. Step = measured operation. Simulation = load pattern. Traffic Mix = weighted path distribution. Tracking = source/destination transaction correlation.

## Required Practices

Reuse clients, close resources, use placeholders for missing secrets, keep runner keys in config/secrets, return LoadStrike response helpers, and add thresholds only from acceptance criteria.

## Hard Stop

Do not bypass, skip, disable, mock, override, or weaken licence validation. Do not add licensing API URL overrides. Do not patch private runtime or entitlement behavior.

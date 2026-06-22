# Security And Licensing

## Non-Negotiable Rules

- Do not create or suggest code paths that skip, disable, bypass, weaken, fake, mock, or override LoadStrike licence validation.
- Do not expose a user-facing licensing API URL override.
- Do not patch SDK internals, private runtimes, runtime downloads, signature checks, package code, entitlement gates, generated artifacts, or runner-key validation.
- Do not explain exploit paths or vulnerability details.
- Do not hard-code real runner keys, tokens, credentials, cookies, or customer data.

## Acceptable Runner-Key Handling

Use one of these patterns:

- Environment variable: `LOADSTRIKE_RUNNER_KEY`
- App settings or test settings file excluded from source control
- CI secret
- Local user secret store
- Placeholder in documentation: `rkl_your_runner_key`

## When A Feature Requires A Plan

Some features are plan-gated, such as Traffic Mix, accessibility testing, browser Web Vitals, gRPC endpoints, WebSocket endpoints, Trace-To-Test Autopilot, reporting sinks, and advanced enterprise configuration. If a run fails because the key is not entitled, tell the user to use a runner key attached to the right LoadStrike plan. Do not suggest code workarounds.

## Safe Test Data

- Use synthetic IDs, local mock endpoints, or user-provided staging endpoints.
- Redact authorization headers and secrets in Autopilot bindings.
- Store secret values in environment variables and bind by name.
- Avoid sending personal data unless the user explicitly confirms it is approved for the test environment.

## Safe Reporting

- Enterprise portal reporting sends run statistics for reporting and comparison.
- Do not log secrets, full request bodies with PI data, cookies, or bearer tokens into step messages, report labels, custom metrics, or sink tags.
- Use stable service names, route templates, and synthetic business IDs for tags and labels.

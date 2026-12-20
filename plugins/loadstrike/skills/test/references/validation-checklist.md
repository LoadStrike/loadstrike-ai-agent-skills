# Validation Checklist

Before returning generated LoadStrike code, verify:

- The code uses the user's chosen language and existing test framework where possible.
- The selected public SDK version and execution mode support the generated API calls. New load tests explicitly select V2 where supported.
- A valid runner key is supplied at runtime via a protected configuration or secret. No secret appears in chat, the source tree or reports.
- Running requires explicit authorization for a bounded profile and target. CI builds cannot accidentally start a workload.
- No code bypasses or overrides licence validation.
- No licensing API URL override is introduced.
- High-load clients are reused and disposed.
- Scenarios model independent workload paths.
- Steps model measured operations inside a scenario.
- Traffic Mix is used for weighted distribution across paths.
- Existing-traffic observation has no load simulations.
- Portal reporting is enabled only when requested and Enterprise-entitled.
- Reporting interval is set only when realtime cadence matters.
- Report formats are explicit when local artifacts matter.
- SDK thresholds are entitled on Pro or Enterprise and match the agreed acceptance criteria. CI checks the required evaluations and propagates failures.
- Secrets and PI data are not logged into report names, tags, labels, custom metrics, or step messages.
- The final answer tells the user what assumptions and placeholders remain.

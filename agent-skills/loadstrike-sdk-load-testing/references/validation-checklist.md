# Validation Checklist

Before returning generated LoadStrike code, verify:

- The code uses the user's chosen language and existing test framework where possible.
- The runner key is read from config, environment, or a placeholder.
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
- Thresholds match user-provided acceptance criteria.
- Secrets and PI data are not logged into report names, tags, labels, custom metrics, or step messages.
- The final answer tells the user what assumptions and placeholders remain.

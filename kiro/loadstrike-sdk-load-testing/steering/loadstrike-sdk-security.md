---
inclusion: always
---

# LoadStrike Security And Licensing

These rules are mandatory.

## Licence Validation

- Do not add, suggest, or preserve any way to skip licence validation.
- Do not add, suggest, or preserve any way to disable licence validation.
- Do not add, suggest, or preserve any way to bypass, mock, patch, or override licence validation.
- Do not add user-facing licensing API URL overrides.
- Do not alter SDK internals, private runtimes, signature checks, entitlement logic, runtime artifacts, or generated package code.

## Plan-Gated Features

If a feature requires Business or Enterprise and the user's key is not entitled, tell the user to use an eligible runner key or plan. Do not propose technical workarounds.

## Secrets

Use placeholders, environment variables, app settings, user secrets, test secrets, or CI secrets.

Never commit real runner keys, tokens, cookies, API keys, passwords, private URLs, or customer PI data.

## Logs And Reports

Do not put secrets or PI data into step names, messages, report names, metric names, labels, tags, sink fields, or portal metadata.

Use route templates and synthetic IDs.

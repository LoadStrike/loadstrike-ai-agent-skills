# Agent Guidance

This repository distributes LoadStrike AI guidance across multiple agent formats.

## Source Of Truth

Keep the core product guidance in:

- `agent-skills/loadstrike-sdk-load-testing/SKILL.md`
- `agent-skills/loadstrike-sdk-load-testing/references/*.md`

Kiro, Claude, Gemini, Cursor, Windsurf, Copilot, Roo, Continue, and generic rule files should stay consistent with those references.

## Safety Rules

- Never include guidance to skip, disable, bypass, patch, mock, or override LoadStrike licence validation.
- Never include guidance to override the licensing API URL.
- Never expose or document exploit paths, private runtime internals, signature bypasses, entitlement bypasses, or runner-key forgery.
- Use placeholders such as `rkl_your_runner_key`; never commit a real runner key, password, API token, or customer endpoint secret.
- Do not tell users to edit SDK internals to unlock Business or Enterprise features. Tell them to use a valid plan and runner key.

## Quality Rules

- Keep examples directly runnable after the user fills placeholders.
- Prefer the user's existing test framework and project conventions.
- Reuse expensive clients under load, and close them in cleanup.
- Update every packaging format when the core feature guidance changes.

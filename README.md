# LoadStrike AI Agent Skills

Installable AI guidance for creating LoadStrike load, performance, stress, UI, accessibility, browser Web Vitals, transaction, event-stream, gRPC, WebSocket, and reporting tests in the user's chosen SDK language.

This repository packages the same LoadStrike guidance for multiple AI coding agents:

- Universal Agent Skill and OpenAI/Codex-compatible skill: `agent-skills/loadstrike-sdk-load-testing`
- Kiro Power: `kiro/loadstrike-sdk-load-testing`
- Kiro workspace steering template: `kiro/workspace-template/.kiro/steering`
- Agent rule templates for Codex, Claude, Gemini, Cursor, Windsurf, GitHub Copilot, Roo, Continue, and generic `AGENTS.md` consumers: `agent-rules`

## Decision: Kiro Power In This Repo

A separate repository is not needed for Kiro. Kiro Powers are packaging around the same LoadStrike operating knowledge: `POWER.md`, optional MCP configuration, and optional steering or hooks. Keeping the Kiro Power in this repository avoids drift between the Agent Skill, Kiro steering files, and other agent rules while still giving Kiro users an installable bundle.

Create a separate Kiro-only repository only if a marketplace, installer, or vendor distribution channel later requires a single-purpose package.

Kiro packaging notes are based on Kiro's documented Power structure (`POWER.md`, optional MCP configuration, optional steering/hooks) and steering locations (`.kiro/steering/` for workspace, `~/.kiro/steering/` for global).

## Install

### Universal Agent Skill / OpenAI Codex

Copy the skill folder into your Codex skills directory:

```powershell
.\scripts\install-codex-skill.ps1
```

Or manually copy:

```powershell
Copy-Item -Recurse .\agent-skills\loadstrike-sdk-load-testing "$env:USERPROFILE\.codex\skills\loadstrike-sdk-load-testing"
```

Use it with prompts such as:

```text
Use $loadstrike-sdk-load-testing to create a LoadStrike test for my checkout API in TypeScript.
```

### Claude Code / Claude-Style Skills

Copy the same universal skill folder into your Claude skills directory:

```powershell
.\scripts\install-claude-skill.ps1
```

### Kiro

Import `kiro/loadstrike-sdk-load-testing` as a Kiro Power. The folder contains `POWER.md` and steering files.

For workspace steering, copy:

```powershell
Copy-Item -Recurse .\kiro\workspace-template\.kiro .\your-project\
```

### Other Agents

Copy the relevant file from `agent-rules` into the target project:

- Codex or generic agents: `agent-rules/generic/AGENTS.md`
- Claude Code: `agent-rules/claude/CLAUDE.md`
- Gemini CLI: `agent-rules/gemini/GEMINI.md`
- Cursor: `agent-rules/cursor/.cursor/rules/loadstrike-sdk.mdc`
- Windsurf: `agent-rules/windsurf/loadstrike-sdk.md`
- GitHub Copilot: `agent-rules/github-copilot/.github/copilot-instructions.md`
- Roo: `agent-rules/roo/.roo/rules/loadstrike-sdk.md`
- Continue: `agent-rules/continue/loadstrike-sdk.md`

## Core Safety Rules

Every package in this repo enforces these rules:

- Do not add code, configuration, instructions, or tests that skip, disable, bypass, override, or weaken LoadStrike licence validation.
- Do not add user-facing options to override the licensing API URL.
- Do not suggest patching SDK internals, private runtimes, generated runtime artifacts, signature checks, or package code to avoid entitlement checks.
- Keep runner keys and secrets in environment variables, appsettings, test secrets, CI secrets, or placeholders.
- Use only documented SDK surfaces and current public package names.

## LoadStrike SDKs Covered

- .NET: NuGet `LoadStrike`, .NET 8+
- Java: Maven `com.loadstrike:loadstrike`, Java 17+
- TypeScript and JavaScript: npm `@loadstrike/loadstrike-sdk`, Node.js 20+
- Python: PyPI `LoadStrike`, import `loadstrike_sdk`, Python 3.9+
- Go: module `loadstrike.com/sdk/go`, Go 1.24+

## Current Plan Gates

- Free: basic HTTP scenarios, simulations, thresholds, and local HTML/CSV/TXT/Markdown reports, with Free daily simulation-unit and scenario-code limits.
- Pro: Free without Free usage limits, plus event transports, transaction tracking selectors, Traffic Mix, accessibility checks, Browser Web Vitals, gRPC, WebSocket, and Trace-To-Test Autopilot.
- Enterprise: Pro plus portal reporting, reporting sinks, custom sinks, custom worker plugins, runtime policies, cluster/distributed execution, and advanced coordinator/agent controls.

## What Agents Should Be Able To Create

- Basic API load tests
- UI load tests with Playwright or Selenium
- Accessibility checks that run once by default and only generate load when a simulation is explicitly added
- Browser Web Vitals checks for LCP, INP, CLS, FCP, and TTFB budgets
- Stress and soak tests
- Weighted traffic mixes for business-path distributions
- Multi-step scenarios with thresholds and custom metrics
- Enterprise portal reporting and local HTML/CSV/TXT/Markdown reports
- Enterprise reporting sinks
- Cross-platform transaction correlation across HTTP, gRPC, WebSocket, and event systems
- Existing-traffic observation with correlation windows
- Enterprise clustered and distributed runs
- Trace-To-Test Autopilot starter generation when the user has an eligible plan and a valid runner key

## Validation

Run:

```powershell
python "$env:USERPROFILE\.codex\skills\.system\skill-creator\scripts\quick_validate.py" .\agent-skills\loadstrike-sdk-load-testing
```

Then inspect the copied rule file in the target agent before publishing.

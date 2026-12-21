<img src="plugins/loadstrike/assets/icon.png" alt="LoadStrike" width="152">

# LoadStrike AI Agent Skills

Draft tests, review scenarios, compare local reports and prepare CI jobs with [LoadStrike for Codex and Claude Code](plugins/loadstrike/README.md). The four commands support C#, Go, Java, Python, TypeScript and JavaScript.

## Install

### Codex and Claude Code plugin

Install from the LoadStrike GitHub marketplace with the commands below, or [install locally](INSTALL.md) from a checkout or the [marketplace ZIP](https://github.com/LoadStrike/loadstrike-ai-agent-skills/releases). Start a new session in your project after installation.

**Codex**

```sh
codex plugin marketplace add LoadStrike/loadstrike-ai-agent-skills
codex plugin add loadstrike@loadstrike-tools
```

**Claude Code**

```sh
claude plugin marketplace add LoadStrike/loadstrike-ai-agent-skills
claude plugin install loadstrike@loadstrike-tools
```

The GitHub installs contain four local skills. Drafting tests and reviewing local reports need no server or runner key.

### Hosted tools and private reports

The separate OpenAI package adds `$loadstrike:plan` and two public tools for guides and HTTP planning. Codex and Claude Code users can also [configure hosted tools directly](HOSTED.md). These tools cannot send load or access private reports.

Enterprise users can opt into [hosted report access](HOSTED.md#enterprise-reports) or install the [local reports connector](portal-mcp/README.md). Both require a short-lived report token for one eligible license. Neither report connection is bundled.

Existing standalone users can continue using the installers below. Choose one installation method per assistant to avoid overlapping skills. The standalone installers replace a previous copy in the selected skills directory.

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

The skills guide the assistant. The SDK and LoadStrike service enforce access at runtime.

- Do not add code, configuration, instructions, or tests that skip, disable, bypass, override, or weaken LoadStrike licence validation.
- Do not add user-facing options to override the licensing API URL.
- Do not suggest patching SDK internals, private runtimes, generated runtime artifacts, signature checks, or package code to avoid entitlement checks.
- Keep runner keys and secrets in environment variables, appsettings, test secrets, CI secrets, or placeholders.
- Use only documented SDK surfaces and current public package names.

## LoadStrike SDKs Covered

- .NET: NuGet `LoadStrike`, .NET 8+
- Java: Maven `com.loadstrike:loadstrike`, Java 17+
- TypeScript and JavaScript: npm `@loadstrike/loadstrike-sdk`, Node.js 20+
- Python: PyPI `LoadStrike`, import `loadstrike_sdk`, Python 3.9.2+
- Go: module `loadstrike.com/sdk/go`, Go 1.26.11+

## Current plan gates

- **Free** covers basic HTTP, simulations and local HTML, CSV, TXT and Markdown reports. Accepted runs consume a monthly allowance with a minimum per run.
- **Pro** adds SDK thresholds and report finalizers, event transports, tracking, Traffic Mix, accessibility, Web Vitals, gRPC, WebSocket and Trace-To-Test Autopilot.
- **Enterprise** adds portal reporting, reporting sinks, custom worker plugins, runtime policies, cluster execution and remote runner keys.

Use a valid runner key for every workload and for Autopilot generation. Local keys are tied to authorized hosts. Confirm the target, load and duration before executing. Check the [current plans](https://loadstrike.com/pricing) and [LoadStrike License Agreement](https://loadstrike.com/license-agreement). Installing this guidance changes no entitlements.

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

## Maintenance

Update the universal skill and its references in `agent-skills/loadstrike-sdk-load-testing`. The plugin includes a self-contained copy so Git installs work without build scripts or symbolic links. After changes, run `python scripts/build-plugin.py --sync` with Python 3.9 or later. Review generated changes and update the other agent formats. See [verification and distribution](RELEASE.md) for the checks and separate archives.

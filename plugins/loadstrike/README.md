# LoadStrike for Codex and Claude Code

Draft a bounded test in the SDK your project uses, review how it measures completion, interpret a report or add CI checks. Supported languages are C#, Go, Java, Python, TypeScript and JavaScript.

| Codex | Claude Code | Try asking |
| --- | --- | --- |
| `$loadstrike:test` | `/loadstrike:test` | Draft an HTTP smoke test for GET /orders at one start per second for 30 seconds. Keep reports local. |
| `$loadstrike:review` | `/loadstrike:review` | Check whether our checkout test measures HTTP acceptance or the completed order. |
| `$loadstrike:analyze` | `/loadstrike:analyze` | Compare these two local reports. Identify changes in p95 and achieved load. |
| `$loadstrike:ci` | `/loadstrike:ci` | Add a compile check and a protected manual test job without starting it. |

## Installation

Use the [installation guide](https://github.com/LoadStrike/loadstrike-ai-agent-skills#install) for local marketplace setup. Start a new session in your project after installation. When using the published LoadStrike marketplace in Claude Code, run the following in your session.

```text
/plugin install loadstrike --marketplace LoadStrike/loadstrike-ai-agent-skills
```

## Access

Drafting code and reading local reports need no runner key. Every workload requires an authorized target, bounded load, online validation and an eligible runner key. Supply the key through your secret store. Never paste credentials into chat. SDK thresholds require Pro or Enterprise. Remote runners and portal reporting require Enterprise.

The plugin contains guidance only. The optional read-only portal connector is configured separately. It cannot start workloads or grant access to a plan. Your assistant's execution permissions and the SDK's license checks still apply.

See the [LoadStrike AI guide](https://loadstrike.com/docs/getting-started/loadstrike-ai-agent-skills) and [license agreement](https://loadstrike.com/license-agreement).

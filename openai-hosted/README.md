# LoadStrike for OpenAI

Use the public planning tools without a sign-in. Try asking “Plan a Free Python HTTP smoke test with 2 starts per second for 15 seconds.” The result describes 30 scheduled starts. No traffic is sent.

| Skill | Use |
| --- | --- |
| `$loadstrike:plan` | Look up a guide or plan a short HTTP workload. |
| `$loadstrike:test` | Draft a test in C#, Go, Java, Python, TypeScript or JavaScript. |
| `$loadstrike:review` | Review traffic, transaction completion and plan requirements. |
| `$loadstrike:analyze` | Interpret local reports and compare runs. |
| `$loadstrike:ci` | Prepare a protected CI workflow. |

The [public MCP service](https://licensing.loadstrike.com/mcp) accepts a guide topic or the SDK language, intended plan, starts per second (1–10) and seconds (1–60). These ranges apply only to the planner. Keep targets, project files, reports and secrets out of public tool inputs. Private reports require a separate authorized Enterprise connection.

Every workload requires explicit permission for the target and load, a valid runner key and online license validation. Free workloads count toward the monthly allowance. SDK thresholds require Pro or Enterprise. Remote runner keys require Enterprise. Never paste a key into chat.

[Documentation](https://loadstrike.com/docs/getting-started/loadstrike-ai-agent-skills) · [Data handling](https://loadstrike.com/security-and-data-handling) · [License agreement](https://loadstrike.com/license-agreement) · [Support](https://loadstrike.com/contact)

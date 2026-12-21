# LoadStrike hosted tools

Choose the endpoints you need. The GitHub plugin and standalone skills work without either connection. If your OpenAI plugin already includes the public service, skip the first setup. Use only one report connector per assistant.

## Public guides and planning

The public Streamable HTTP endpoint is `https://licensing.loadstrike.com/mcp`. It requires no sign-in. Never attach an authorization header to this connection.

| Tool | What the assistant sends |
| --- | --- |
| `loadstrike_get_guide` | One `topic` from `getting-started`, `licensing`, `reporting`, `ci`, `transactions` or `portal`. |
| `loadstrike_plan_http_test` | `language` (`csharp`, `go`, `java`, `python`, `typescript` or `javascript`), `plan` (`free`, `pro` or `enterprise`), integer `startsPerSecond` (1–10) and integer `durationSeconds` (1–60). |

Keep target URLs, personal information, code, reports and credentials out of tool inputs. These tools return guidance only. The ranges above apply to the planning tool. Selecting a plan cannot change SDK limits, validate a license or start a test.

**Codex** users can add this entry to their personal `~/.codex/config.toml`.

```toml
[mcp_servers.loadstrike]
url = "https://licensing.loadstrike.com/mcp"
```

**Claude Code** users can register the service for their account with the CLI.

```sh
claude mcp add --transport http --scope user loadstrike https://licensing.loadstrike.com/mcp
```

Start a new session and try “Plan a Free Python HTTP smoke test with 2 starts per second for 15 seconds.” Expect 30 scheduled starts. No workload runs.

## Enterprise reports

The separate Streamable HTTP endpoint is `https://licensing.loadstrike.com/mcp/reports`. It can read recent runs and compare the latest observed p95 for one scenario across two runs. Only use it where sharing report fields with your assistant is authorized. If you already use the [local connector](portal-mcp/README.md), remove its entry before configuring the hosted one.

1. In the [customer portal](https://loadstrike.com/customer-portal), open Run Reports and request a read-only report token for one active Enterprise license with portal reporting. The token is limited to that license and expires within 15 minutes. If the control is unavailable, check access with your account owner.
2. Supply `LOADSTRIKE_PORTAL_REPORT_TOKEN` to the assistant process from a local secret manager. Keep the value out of chat, shell history, configuration files and source control. The hosted connection needs only this token. It will not accept runner keys or a portal login session.
3. Configure your client below. Keep the environment variable reference literal. Start the client in a trusted project. Ask it to list the last five runs and compare checkout p95 for the two most recent completed runs with a checkout scenario.
4. For expired access, obtain a new token and restart the client with the new environment. Remove the connection and clear the variable after use.

**Codex** users can add this entry to their personal `~/.codex/config.toml`.

```toml
[mcp_servers.loadstrike_reports]
url = "https://licensing.loadstrike.com/mcp/reports"
bearer_token_env_var = "LOADSTRIKE_PORTAL_REPORT_TOKEN"
```

**Claude Code** users can merge this entry into a trusted project's `.mcp.json`. Review the destination URL before allowing the connection.

```json
{
  "mcpServers": {
    "loadstrike_reports": {
      "type": "http",
      "url": "https://licensing.loadstrike.com/mcp/reports",
      "headers": {
        "Authorization": "Bearer ${LOADSTRIKE_PORTAL_REPORT_TOKEN}"
      }
    }
  }
}
```

- `loadstrike_list_runs` accepts an optional scenario filter and a limit from 1 to 20. The default is five. Counts cover the whole run.
- `loadstrike_compare_runs` needs a `runId`, a different `baselineRunId` and one exact `scenario` without commas. The latest observed p95 can change while a run is active.

## Running workloads

Every workload needs an authorized target, explicit approval of the load and duration, a valid runner key and online SDK license validation. Accepted Free runs count toward the monthly allowance, including the minimum per run. Thresholds need Pro or Enterprise. Portal reporting and remote runner keys need Enterprise. The [current plan rules](README.md#current-plan-gates) still apply.

[Data handling](https://loadstrike.com/security-and-data-handling) · [License agreement](https://loadstrike.com/license-agreement) · [Support](https://loadstrike.com/contact) · [Codex MCP configuration](https://developers.openai.com/codex/mcp) · [Claude Code MCP configuration](https://code.claude.com/docs/en/mcp)

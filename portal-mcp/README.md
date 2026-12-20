<img src="icon.png" alt="LoadStrike" width="152">

# LoadStrike portal reports for MCP

Use this optional local server to read recent runs and compare a named scenario across two runs. It requires Node.js 20 or later, an active Enterprise license with portal reporting and a portal deployment that offers report tokens. Account owners and accepted members with eligible access can request one.

The server sends authenticated GET requests only to the LoadStrike reports service. It cannot run tests, change settings or issue tokens. Returned report fields are visible to your assistant. Only connect it in a trusted project where sharing those fields is authorized.

## Setup

1. Extract the separate connector ZIP, or open `portal-mcp` in a checkout. From that directory run `npm ci --omit=dev --ignore-scripts`. Keep this folder in place.
2. Configure your assistant using one of the examples below. Replace the example file path with the absolute path to `server.mjs`. On Windows, paths such as `C:/tools/loadstrike/portal-mcp/server.mjs` work.
3. In the [customer portal](https://loadstrike.com/customer-portal), open Run Reports and request a read-only report token for the intended license. If this option is unavailable, check eligibility and deployment with the portal owner.
4. Use your local secret manager to supply `LOADSTRIKE_PORTAL_REPORT_TOKEN` and the matching `LOADSTRIKE_PORTAL_LICENSE_ID` to the assistant process for this session. Do not put values in chat, command arguments, repository files or shell history. A runner key or login session cannot substitute for a report token.
5. Start the assistant in a new session. Request the specific report or comparison. The token lasts at most 15 minutes. After expiry, obtain a fresh one, replace the process environment and restart the connector. Remove the variables after use.

### Codex

Add a local entry to your personal Codex configuration.

```toml
[mcp_servers.loadstrike_reports]
command = "node"
args = ["/absolute/path/to/portal-mcp/server.mjs"]
env_vars = ["LOADSTRIKE_PORTAL_REPORT_TOKEN", "LOADSTRIKE_PORTAL_LICENSE_ID"]
```

### Claude Code

Merge this entry into the trusted project's `.mcp.json`. Keep the variable references literal.

```json
{
  "mcpServers": {
    "loadstrike_reports": {
      "type": "stdio",
      "command": "node",
      "args": ["/absolute/path/to/portal-mcp/server.mjs"],
      "env": {
        "LOADSTRIKE_PORTAL_REPORT_TOKEN": "${LOADSTRIKE_PORTAL_REPORT_TOKEN}",
        "LOADSTRIKE_PORTAL_LICENSE_ID": "${LOADSTRIKE_PORTAL_LICENSE_ID}"
      }
    }
  }
}
```

## Use the tools

> List the last five LoadStrike portal runs containing checkout. Compare p95 for checkout in the two most recent completed runs. Use the earlier run as the baseline.

- `loadstrike_list_runs` takes an optional `scenario` filter and `limit` from 1 to 20. It defaults to five runs. Counts cover each whole run and the response shows up to 20 scenario names per run.
- `loadstrike_compare_runs` requires `runId`, `baselineRunId` and one exact `scenario` name without commas. It returns the latest observed p95 latency and timestamp for each run, the change in milliseconds and the percentage change. A zero baseline gives a null percentage. Missing readings or conflicting values at the latest millisecond leave the comparison inconclusive. A live trend can change.

Both reads are scoped to the same license and rechecked by the portal. A report token is separate from the runner key required by the [LoadStrike License Agreement](https://loadstrike.com/license-agreement).

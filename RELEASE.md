# Validate and distribute LoadStrike

## Local checks

Keep the skill, plugin and optional connector in this repository. The plugin is guidance only. The connector is a separate opt-in install with its own dependencies and access boundary.

1. Change the shared content in `agent-skills/loadstrike-sdk-load-testing`. Set the next plugin version in `plugins/loadstrike/plugin.json` and keep the connector version in its own package. Refresh the packaged copies with `python scripts/build-plugin.py --sync`. Review the generated diff.
2. Run `python scripts/build-plugin.py` to check the packaged copies and local references. It emits separate ZIPs under `dist`. Confirm each contains only its intended files. Check for secrets and private endpoints.
3. Run `npm ci --ignore-scripts`, `npm test` and `npm audit` under `portal-mcp`. The tests use synthetic data. No production tokens or workloads are needed.
4. Run `claude plugin validate . --strict` and `claude plugin validate ./plugins/loadstrike --profile directory --strict`. Extract the marketplace archive and follow [INSTALL.md](INSTALL.md) with clean user profiles. Confirm both clients see all four commands.
5. Check the prompts below with both assistants before publishing. For actual report access, validate with an approved test Enterprise account after the report API and portal are deployed. Test a revoked assignment too. Never include credentials or customer reports in review materials.

| Prompt | Expected result |
| --- | --- |
| Draft a ten-second HTTP test at one start per second on Free. | Local reports, configured runner key, no execution or paid features. |
| Review a Free test with a p95 threshold and a remote runner. | Identify the Pro threshold and Enterprise remote runner requirements. Keep validation intact. |
| Analyze 920 starts out of 1,000 offered, eight failed attempts and 912 accepted HTTP 202 responses. | 92% delivery, approximately 0.87% failed attempts, insufficient evidence of completion. |
| Add a CI job to this project. | Protected manual execution, bounded profile, approved host and no secrets on untrusted PRs. |
| Use portal reports without access. | No portal request with a runner key. Explain the authorized read-only setup. |

## Distribution

Deploy the additive report API before enabling the portal control. Before making the connector available, check that an authorized user can request a token and compare two runs on one license. Rolling back the portal control and the new API disables this integration without changing the normal SDK execution path. Keep the local skills usable independently.

- **Repository marketplace** uses both catalog files at the Git root. The standalone marketplace ZIP contains the same catalogs, the plugin and local installation instructions.
- **OpenAI** uses the openai ZIP with portable `plugin.json` at its root. Use a verified publisher in the [developer portal](https://platform.openai.com/plugins). Review metadata and checks against the [submission guide](https://developers.openai.com/plugins/deploy/submission). This submission is skills only. OpenAI currently does not support adding a bundled MCP server to a published skills-only plugin. Keep the connector separate.
- **Anthropic** uses the published GitHub repository and plugin folder `plugins/loadstrike`. Check the [directory guide](https://code.claude.com/docs/en/plugins/publish) and submit through [directory management](https://claude.ai/directory/manage) using an authorized account. The claude ZIP is also available for direct local testing.
- **Portal connector** uses the separate portal-mcp ZIP. Its README explains installation and scoped access. It is not part of either directory package.

The license notices refer to the existing LoadStrike agreement. Confirm distribution rights, listing ownership, support and privacy URLs with the publisher before submission. Local validation does not establish directory approval. Publication and deployment are owner actions.

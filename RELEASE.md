# Validate and distribute LoadStrike

## Local checks

The GitHub plugin and standalone skills work locally. The OpenAI hosted build adds a planning skill and the public MCP connection. Private report access always requires a separate opt-in setup.

1. Change the shared content in `agent-skills/loadstrike-sdk-load-testing`. Set the next plugin version in `plugins/loadstrike/plugin.json` and keep the connector version in its own package. Refresh the packaged copies with `python scripts/build-plugin.py --sync`. Review the generated diff.
2. Update [hosted metadata](openai-hosted/.codex-plugin/plugin.json) separately when the hosted version changes. Run `python scripts/test_packages.py` to build all five archives, check their contents and verify the listing fields. If Codex CLI is on PATH, the tests also install both Codex variants in temporary profiles. Check for secrets with `gitleaks dir dist --redact=100 --max-archive-depth 2`.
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
- **OpenAI** uses `dist/loadstrike-openai-hosted-1.1.0.zip` for the initial MCP submission. The separate `loadstrike-openai-1.0.0.zip` remains a skills-only portable package. OpenAI requires a new submission for MCP if a skills-only plugin already exists.
- **Anthropic** uses the published GitHub repository and plugin folder `plugins/loadstrike`. Check the [directory guide](https://code.claude.com/docs/en/plugins/publish) and submit through [directory management](https://claude.ai/directory/manage) using an authorized account. The claude ZIP is also available for direct local testing.
- **Portal connector** uses the separate portal-mcp ZIP. Its README explains installation and scoped access. It is not part of either directory package.

The license notices refer to the existing LoadStrike agreement. Confirm distribution rights, listing ownership, support and privacy URLs with the publisher before submission. Local validation does not establish directory approval. Publication and deployment are owner actions.

## OpenAI review checklist

Follow the [submission guide](https://developers.openai.com/plugins/deploy/submission) with a verified LoadStrike publisher and the owning organization in the [developer portal](https://platform.openai.com/plugins).

1. Inspect the hosted ZIP for the native Codex files `.codex-plugin/plugin.json` and `.mcp.json`. Check the 512 × 512 LoadStrike logo and the four listing URLs in a signed-out browser. Public tools should work without sign-in or reviewer credentials.
2. Connect a clean client to the production [public endpoint](HOSTED.md#public-guides-and-planning). Confirm that only the two read-only guide and planning tools appear. Execute all five positive prompts and all three negative prompts in the [review metadata](openai-hosted/.codex-plugin/plugin.json). Record observed results and tool calls. Never demonstrate real traffic, portal credentials or private data.
3. Publish the walkthrough at the exact `review.demo_recording_url` in the manifest and confirm a reviewer can play it without signing in. Record the final ZIP checksum with `Get-FileHash dist/loadstrike-openai-hosted-1.1.0.zip -Algorithm SHA256`.
4. Upload the hosted ZIP. Complete domain verification using the exact plain-text challenge at the HTTPS origin and path shown in the dashboard. Preserve any existing challenge for another app. Connect the single no-auth server, review the scanned tools and resolve metadata and skill findings.
5. Confirm the imported test cases, video, release notes, publisher and availability before submitting. Keep the public MCP URL stable through updates. Never add the private report endpoint, bearer headers, runner keys or local connector to this ZIP.

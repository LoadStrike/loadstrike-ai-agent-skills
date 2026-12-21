---
name: plan
description: Look up a public LoadStrike guide or plan a short HTTP workload without generating traffic. Use for licensing, reporting, CI, transactions, portal guidance and bounded HTTP planning.
---

# LoadStrike guidance and HTTP planning

Use the public tools only for guides or planning. Never send target URLs, project content, account details, identifiers, logs, report files or credentials to them. These tools cannot start a test or access private reports. If asked to do either through a public tool, explain that limitation without calling it. Private reports require a separate authorized connection.

- For a guide, call `loadstrike_get_guide` with one `topic` from `getting-started`, `licensing`, `reporting`, `ci`, `transactions` or `portal`. Summarize the relevant guidance.
- For a short HTTP plan, call `loadstrike_plan_http_test` with all four inputs. Choose `language` from `csharp`, `go`, `java`, `python`, `typescript` or `javascript`. Set `plan` to the user's intended `free`, `pro` or `enterprise` tier. Use whole numbers for `startsPerSecond` (1–10) and `durationSeconds` (1–60).
- Ask for missing or out-of-range inputs before calling the planner. Never silently change them. These bounds apply only to planning. Describe scheduled starts separately from actual requests, throughput or completed transactions. State that no workload ran.
- If the service is unavailable, say so and offer to draft an offline plan from the user's inputs. Do not claim tool results or plan eligibility.

A plan selection cannot grant access. Require an authorized target, explicit approval, a valid runner key and online SDK validation before any execution. Preserve every licensing check and the fixed licensing service. SDK thresholds require Pro or Enterprise. Portal reporting and remote runner keys require Enterprise. Never ask for secrets in chat.

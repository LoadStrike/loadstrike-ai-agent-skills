# Examples

Use these as shape references. Adapt to the user's test framework and project conventions.

## C# API Load Test

```csharp
using LoadStrike;

var runnerKey = Environment.GetEnvironmentVariable("LOADSTRIKE_RUNNER_KEY")
    ?? throw new InvalidOperationException("LOADSTRIKE_RUNNER_KEY is required.");

using var httpClient = new HttpClient
{
    BaseAddress = new Uri("https://api.example.com"),
    Timeout = TimeSpan.FromSeconds(15)
};

var scenario = LoadStrikeScenario.Create("read-order", async context =>
{
    var step = await LoadStrikeStep.Run<string>("GET /orders/{id}", context, async () =>
    {
        using var response = await httpClient.GetAsync($"/orders/{context.InvocationNumber}");
        return response.IsSuccessStatusCode
            ? LoadStrikeResponse.Ok<string>(statusCode: ((int)response.StatusCode).ToString())
            : LoadStrikeResponse.Fail<string>(statusCode: ((int)response.StatusCode).ToString());
    });

    return step.AsReply();
})
.WithLoadSimulations(LoadStrikeSimulation.Inject(30, TimeSpan.FromSeconds(1), TimeSpan.FromSeconds(60)));

var result = LoadStrikeRunner.RegisterScenarios(scenario)
    .WithRunnerKey(runnerKey)
    .WithPortalReporting()
    .WithReportingInterval(TimeSpan.FromSeconds(5))
    .Run();
```

## TypeScript API Load Test

```ts
import { Agent } from "undici";
import {
  LoadStrikeResponse,
  LoadStrikeRunner,
  LoadStrikeScenario,
  LoadStrikeSimulation,
  LoadStrikeStep,
} from "@loadstrike/loadstrike-sdk";

const runnerKey = process.env.LOADSTRIKE_RUNNER_KEY;
if (!runnerKey) throw new Error("LOADSTRIKE_RUNNER_KEY is required.");

const agent = new Agent({ connections: 200 });

try {
  const scenario = LoadStrikeScenario
    .create("read-order", async (context) =>
      LoadStrikeStep.run("GET /orders/{id}", context, async () => {
        const response = await fetch(`https://api.example.com/orders/${context.invocationNumber}`, {
          dispatcher: agent,
        } as any);

        return response.ok
          ? LoadStrikeResponse.ok(String(response.status))
          : LoadStrikeResponse.fail(String(response.status));
      }))
    .withLoadSimulations(LoadStrikeSimulation.inject(30, 1, 60));

  await LoadStrikeRunner
    .registerScenarios(scenario)
    .withRunnerKey(runnerKey)
    .withPortalReporting()
    .withReportingInterval(5)
    .run();
} finally {
  await agent.close();
}
```

## JavaScript API Load Test

```js
import { Agent } from "undici";
import {
  LoadStrikeResponse,
  LoadStrikeRunner,
  LoadStrikeScenario,
  LoadStrikeSimulation,
  LoadStrikeStep,
} from "@loadstrike/loadstrike-sdk";

const runnerKey = process.env.LOADSTRIKE_RUNNER_KEY;
if (!runnerKey) throw new Error("LOADSTRIKE_RUNNER_KEY is required.");

const agent = new Agent({ connections: 200 });

try {
  const scenario = LoadStrikeScenario
    .create("read-order", async (context) =>
      LoadStrikeStep.run("GET /orders/{id}", context, async () => {
        const response = await fetch(`https://api.example.com/orders/${context.invocationNumber}`, {
          dispatcher: agent,
        });
        return response.ok
          ? LoadStrikeResponse.ok(String(response.status))
          : LoadStrikeResponse.fail(String(response.status));
      }))
    .withLoadSimulations(LoadStrikeSimulation.inject(30, 1, 60));

  await LoadStrikeRunner
    .registerScenarios(scenario)
    .withRunnerKey(runnerKey)
    .withPortalReporting()
    .withReportingInterval(5)
    .run();
} finally {
  await agent.close();
}
```

## Python API Load Test

```python
import os
import requests

from loadstrike_sdk import (
    LoadStrikeResponse,
    LoadStrikeRunner,
    LoadStrikeScenario,
    LoadStrikeSimulation,
    LoadStrikeStep,
)

runner_key = os.environ["LOADSTRIKE_RUNNER_KEY"]
session = requests.Session()
session.headers.update({"Accept": "application/json"})

def run_order(context):
    def step_body():
        response = session.get(
            f"https://api.example.com/orders/{context.invocation_number}",
            timeout=15,
        )
        return (
            LoadStrikeResponse.ok(str(response.status_code))
            if response.ok
            else LoadStrikeResponse.fail(str(response.status_code))
        )

    return LoadStrikeStep.run("GET /orders/{id}", context, step_body).as_reply()

try:
    scenario = (
        LoadStrikeScenario.create("read-order", run_order)
        .with_load_simulations(LoadStrikeSimulation.inject(30, 1, 60))
    )

    result = (
        LoadStrikeRunner.register_scenarios(scenario)
        .with_runner_key(runner_key)
        .with_portal_reporting()
        .with_reporting_interval(5)
        .run()
    )
finally:
    session.close()
```

## Java API Load Test

```java
import com.loadstrike.runtime.LoadStrikeRuntime.LoadStrikeResponse;
import com.loadstrike.runtime.LoadStrikeRuntime.LoadStrikeRunner;
import com.loadstrike.runtime.LoadStrikeRuntime.LoadStrikeScenario;
import com.loadstrike.runtime.LoadStrikeRuntime.LoadStrikeSimulation;
import com.loadstrike.runtime.LoadStrikeRuntime.LoadStrikeStep;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

var runnerKey = System.getenv("LOADSTRIKE_RUNNER_KEY");
if (runnerKey == null || runnerKey.isBlank()) {
  throw new IllegalStateException("LOADSTRIKE_RUNNER_KEY is required.");
}

var httpClient = HttpClient.newHttpClient();

var scenario = LoadStrikeScenario
    .create("read-order", context -> LoadStrikeStep.run(
        "GET /orders/{id}",
        context,
        () -> {
          try {
            var request = HttpRequest.newBuilder()
                .uri(URI.create("https://api.example.com/orders/" + context.invocationNumber))
                .GET()
                .build();
            var response = httpClient.send(request, HttpResponse.BodyHandlers.discarding());
            return response.statusCode() < 400
                ? LoadStrikeResponse.ok(String.valueOf(response.statusCode()))
                : LoadStrikeResponse.fail(String.valueOf(response.statusCode()));
          } catch (Exception ex) {
            return LoadStrikeResponse.fail("EXCEPTION", ex.getMessage());
          }
        }))
    .withLoadSimulations(LoadStrikeSimulation.inject(30, 1d, 60d));

var result = LoadStrikeRunner
    .registerScenarios(scenario)
    .withRunnerKey(runnerKey)
    .withPortalReporting()
    .withReportingInterval(5d)
    .run();
```

## Go API Load Test

```go
package main

import (
	"net/http"
	"os"
	"strconv"
	"time"

	loadstrike "loadstrike.com/sdk/go"
)

func main() {
	runnerKey := os.Getenv("LOADSTRIKE_RUNNER_KEY")
	if runnerKey == "" {
		panic("LOADSTRIKE_RUNNER_KEY is required")
	}

	client := &http.Client{Timeout: 15 * time.Second}

	scenario := loadstrike.CreateScenario("read-order", func(ctx loadstrike.LoadStrikeScenarioContext) loadstrike.LoadStrikeReply {
		return loadstrike.LoadStrikeStep.Run("GET /orders/{id}", ctx, func(loadstrike.LoadStrikeScenarioContext) loadstrike.LoadStrikeReply {
			request, _ := http.NewRequest(http.MethodGet, "https://api.example.com/orders/"+strconv.Itoa(ctx.InvocationNumber()), nil)
			response, err := client.Do(request)
			if err != nil {
				return loadstrike.LoadStrikeResponse.Fail("EXCEPTION")
			}
			defer response.Body.Close()
			if response.StatusCode < 400 {
				return loadstrike.LoadStrikeResponse.Ok(strconv.Itoa(response.StatusCode))
			}
			return loadstrike.LoadStrikeResponse.Fail(strconv.Itoa(response.StatusCode))
		})
	}).WithLoadSimulations(
		loadstrike.LoadStrikeSimulation.Inject(30, loadstrike.DurationFromSeconds(1), loadstrike.DurationFromSeconds(60)),
	)

	loadstrike.Create().
		AddScenario(scenario).
		WithRunnerKey(runnerKey).
		WithPortalReporting().
		WithReportingInterval(loadstrike.DurationFromSeconds(5)).
		Run()
}
```

## Traffic Mix

Use this when one total profile owns several scenario lanes.

```ts
const checkout = LoadStrikeScenario.create("checkout", async () => LoadStrikeResponse.ok("200"));
const search = LoadStrikeScenario.create("search", async () => LoadStrikeResponse.ok("200"));
const account = LoadStrikeScenario.create("account-lookup", async () => LoadStrikeResponse.ok("200"));

const mix = LoadStrikeTrafficMix
  .create("commerce-mix")
  .withTotalLoad(LoadStrikeSimulation.inject(1000, 1, 60))
  .withScenarioMix(
    LoadStrikeScenarioShare.create(checkout, 60),
    LoadStrikeScenarioShare.create(search, 30),
    LoadStrikeScenarioShare.create(account, 10),
  );

await LoadStrikeRunner
  .registerTrafficMix(mix)
  .withRunnerKey(process.env.LOADSTRIKE_RUNNER_KEY!)
  .withPortalReporting()
  .run();
```

## Existing Traffic Observation

Use this when traffic already exists and LoadStrike should correlate source and destination observations for a window.

```text
Create consume source endpoint + consume destination endpoint.
Set the same tracking selector on both sides.
Set run mode to CorrelateExistingTraffic.
Set ForDuration to the observation window.
Do not add load simulations.
```

## Accessibility And Web Vitals Pattern

Use this shape when the user wants quality gates without generated load. Add simulations only when they explicitly ask for load.

```text
Create a LoadStrikeAccessibility or LoadStrikeBrowserWebVitals scenario.
Set the absolute URL and budgets.
Run the user's checker callback once, or use the built-in Playwright/Selenium Web Vitals collector once.
Return violation details or metric values.
Register the scenario with a valid Pro/Enterprise runner key.
Do not attach load simulations unless the user asks for accessibility or vitals under load.
```

## gRPC And WebSocket Endpoint Pattern

```text
Use GrpcEndpointDefinition or WebSocketEndpointDefinition for protocol tracking workflows.
Reuse generated gRPC clients or project WebSocket helpers.
Bind stable metadata/message fields for correlation.
Keep payloads redacted in names, messages, reports, and tags.
```

## UI Load Test Pattern

```text
Launch browser in scenario setup when possible.
For each step, create isolated context/page or reset state.
Navigate, perform the user action, assert the visible completion condition.
Return LoadStrikeResponse.ok or fail.
Close page/context after iteration and browser in cleanup.
Use conservative load unless the user has browser-grid capacity.
```

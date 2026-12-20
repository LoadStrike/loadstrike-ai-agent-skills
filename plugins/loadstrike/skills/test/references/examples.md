# HTTP smoke tests

These standalone entry points offer one scenario start per second for ten seconds, with no warm-up or automatic redirects. Use the project's public SDK package from [language recipes](language-recipes.md). The Python sample also uses Requests. A 2xx response measures acceptance here. Check the actual business outcome separately for asynchronous operations.

Only execute after approval for that target and profile. Set `LOADSTRIKE_TARGET_URL` to the full authorized HTTP or HTTPS health endpoint, without credentials. Supply a valid `LOADSTRIKE_RUNNER_KEY` through the normal secret store. Free plan minimum usage per run still applies. Reports stay local. These examples do not make pass/fail decisions for CI. See [CI](workflows.md#ci) for result handling.

## C# console application

```csharp
using System;
using System.Net.Http;
using LoadStrike;

var key = Environment.GetEnvironmentVariable("LOADSTRIKE_RUNNER_KEY")
    ?? throw new InvalidOperationException("Set LOADSTRIKE_RUNNER_KEY.");
var url = new Uri(Environment.GetEnvironmentVariable("LOADSTRIKE_TARGET_URL")
    ?? throw new InvalidOperationException("Set LOADSTRIKE_TARGET_URL."));
using var client = new HttpClient(new HttpClientHandler { AllowAutoRedirect = false })
    { Timeout = TimeSpan.FromSeconds(5) };

var scenario = LoadStrikeScenario.Create("health", async context =>
{
    var step = await LoadStrikeStep.Run<string>("GET health", context, async () =>
    {
        using var response = await client.GetAsync(url);
        var status = ((int)response.StatusCode).ToString();
        return response.IsSuccessStatusCode
            ? LoadStrikeResponse.Ok<string>(statusCode: status)
            : LoadStrikeResponse.Fail<string>(statusCode: status);
    });
    return step.AsReply();
})
.WithoutWarmUp()
.WithLoadSimulations(LoadStrikeSimulation.Inject(1, TimeSpan.FromSeconds(1), TimeSpan.FromSeconds(10)));

LoadStrikeRunner.RegisterScenarios(scenario)
    .UseLoadEngineV2()
    .WithRunnerKey(key)
    .Run();
```

## Go

```go
package main

import (
    "io"
    "net/http"
    "os"
    "strconv"
    "time"

    loadstrike "loadstrike.com/sdk/go"
)

func main() {
    key, url := os.Getenv("LOADSTRIKE_RUNNER_KEY"), os.Getenv("LOADSTRIKE_TARGET_URL")
    if key == "" || url == "" {
        panic("Set LOADSTRIKE_RUNNER_KEY and LOADSTRIKE_TARGET_URL.")
    }
    client := &http.Client{
        Timeout: 5 * time.Second,
        CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse },
    }
    defer client.CloseIdleConnections()

    scenario := loadstrike.CreateScenario("health", func(ctx loadstrike.LoadStrikeScenarioContext) loadstrike.LoadStrikeReply {
        return loadstrike.LoadStrikeStep.Run("GET health", ctx, func(loadstrike.LoadStrikeScenarioContext) loadstrike.LoadStrikeReply {
            response, err := client.Get(url)
            if err != nil {
                return loadstrike.LoadStrikeResponse.Fail("request_error")
            }
            defer response.Body.Close()
            if _, err := io.Copy(io.Discard, response.Body); err != nil {
                return loadstrike.LoadStrikeResponse.Fail("read_error")
            }
            status := strconv.Itoa(response.StatusCode)
            if response.StatusCode >= 200 && response.StatusCode < 300 {
                return loadstrike.LoadStrikeResponse.Ok(status)
            }
            return loadstrike.LoadStrikeResponse.Fail(status)
        })
    }).WithoutWarmUp().WithLoadSimulations(
        loadstrike.LoadStrikeSimulation.Inject(1, loadstrike.DurationFromSeconds(1), loadstrike.DurationFromSeconds(10)),
    )
    loadstrike.RegisterScenarios(scenario).UseLoadEngineV2().WithRunnerKey(key).Run()
}
```

## Java

Save as `HealthTest.java`.

```java
import com.loadstrike.runtime.LoadStrikeRuntime.LoadStrikeResponse;
import com.loadstrike.runtime.LoadStrikeRuntime.LoadStrikeRunner;
import com.loadstrike.runtime.LoadStrikeRuntime.LoadStrikeScenario;
import com.loadstrike.runtime.LoadStrikeRuntime.LoadStrikeSimulation;
import com.loadstrike.runtime.LoadStrikeRuntime.LoadStrikeStep;
import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

public class HealthTest {
    public static void main(String[] args) {
        var key = System.getenv("LOADSTRIKE_RUNNER_KEY");
        var url = System.getenv("LOADSTRIKE_TARGET_URL");
        if (key == null || key.isBlank() || url == null || url.isBlank()) {
            throw new IllegalStateException("Set LOADSTRIKE_RUNNER_KEY and LOADSTRIKE_TARGET_URL.");
        }
        var client = HttpClient.newHttpClient();
        var request = HttpRequest.newBuilder(URI.create(url))
            .timeout(Duration.ofSeconds(5)).GET().build();

        var scenario = LoadStrikeScenario.create("health", context ->
            LoadStrikeStep.run("GET health", context, () -> {
                try {
                    int code = client.send(request, HttpResponse.BodyHandlers.discarding()).statusCode();
                    return code >= 200 && code < 300
                        ? LoadStrikeResponse.ok(String.valueOf(code))
                        : LoadStrikeResponse.fail(String.valueOf(code));
                } catch (InterruptedException ex) {
                    Thread.currentThread().interrupt();
                    return LoadStrikeResponse.fail("interrupted");
                } catch (IOException ex) {
                    return LoadStrikeResponse.fail("request_error");
                }
            }))
            .withoutWarmUp()
            .withLoadSimulations(LoadStrikeSimulation.inject(1, 1d, 10d));

        LoadStrikeRunner.registerScenarios(scenario)
            .useLoadEngineV2()
            .withRunnerKey(key)
            .run();
    }
}
```

## Python

```python
import os
import requests
from loadstrike_sdk import (
    LoadStrikeResponse, LoadStrikeRunner, LoadStrikeScenario,
    LoadStrikeSimulation, LoadStrikeStep,
)


def main():
    key = os.environ["LOADSTRIKE_RUNNER_KEY"]
    url = os.environ["LOADSTRIKE_TARGET_URL"]
    with requests.Session() as client:
        def check():
            try:
                with client.get(url, timeout=5, allow_redirects=False) as response:
                    status = str(response.status_code)
                    if 200 <= response.status_code < 300:
                        return LoadStrikeResponse.ok(status_code=status)
                    return LoadStrikeResponse.fail(status_code=status)
            except requests.RequestException:
                return LoadStrikeResponse.fail(status_code="request_error")

        def health(context):
            return LoadStrikeStep.run("GET health", context, check).as_reply()

        scenario = (
            LoadStrikeScenario.create("health", health)
            .without_warm_up()
            .with_load_simulations(LoadStrikeSimulation.inject(1, 1, 10))
        )
        return (
            LoadStrikeRunner.register_scenarios(scenario)
            .use_load_engine_v2()
            .with_runner_key(key)
            .run()
        )


if __name__ == "__main__":
    main()
```

## TypeScript and JavaScript

The same ES module works as a TypeScript `.mts` entry point with Node types or as JavaScript `.mjs`. Node's built-in `fetch` reuses connections.

```ts
import {
  LoadStrikeResponse, LoadStrikeRunner, LoadStrikeScenario,
  LoadStrikeSimulation, LoadStrikeStep,
} from "@loadstrike/loadstrike-sdk";

const key = process.env.LOADSTRIKE_RUNNER_KEY;
const target = process.env.LOADSTRIKE_TARGET_URL;
if (!key || !target) throw new Error("Set LOADSTRIKE_RUNNER_KEY and LOADSTRIKE_TARGET_URL.");
const url = new URL(target);

const scenario = LoadStrikeScenario.create("health", async context => {
  return LoadStrikeStep.run("GET health", context, async () => {
    try {
      const response = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(5000) });
      await response.arrayBuffer();
      return response.ok
        ? LoadStrikeResponse.ok(String(response.status))
        : LoadStrikeResponse.fail(String(response.status));
    } catch {
      return LoadStrikeResponse.fail("request_error");
    }
  });
})
  .withoutWarmUp()
  .withLoadSimulations(LoadStrikeSimulation.inject(1, 1, 10));

await LoadStrikeRunner.registerScenarios(scenario)
  .useLoadEngineV2()
  .withRunnerKey(key)
  .run();
```

## Other requests

- **Traffic Mix**. For a Pro or Enterprise workload split 60/30/10 across checkout, search and account lookup, register three scenarios with shares under one total profile. Avoid assigning the total rate to every lane.
- **HTTP to Kafka**. For an HTTP 202 response followed by a Kafka confirmation, match the same order ID on both sides. Measure acceptance and completion separately and report missing and duplicate events. For existing traffic observe both consume endpoints without adding simulations.
- **Browser checks**. Use a single accessibility or Web Vitals check by default. Add simulations only when explicitly requested and authorized. Close test-owned browser resources.
- **gRPC and WebSocket**. Reuse the project's client or supported native endpoints. Choose a stable correlation field and keep payloads out of metric names and tags.

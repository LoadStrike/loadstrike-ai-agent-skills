# Try LoadStrike locally

Extract the marketplace ZIP into a folder you plan to keep. Open a terminal in the folder containing `plugins`, `.agents` and `.claude-plugin`. Use the current CLI for your assistant. The local marketplace does not require a public directory listing.

## Codex

```sh
codex plugin marketplace add .
codex plugin add loadstrike@loadstrike-tools
```

Start a new session in your application and enter the following prompt.

> $loadstrike:test Draft a ten-second HTTP health check at one start per second with local reports. Do not run it.

## Claude Code

```sh
claude plugin marketplace add ./
claude plugin install loadstrike@loadstrike-tools
```

Start a new session in your application and try this command.

```text
/loadstrike:review Check whether the checkout test counts HTTP 202 as completion. Do not run it.
```

[All four commands](plugins/loadstrike/README.md) work without enabling portal access. No workload should run during installation. Use a valid runner key through your secret store only when the SDK requires one. The optional Enterprise report connector is distributed separately.

If you already registered an older local preview, remove that preview plugin and its local marketplace through your assistant before changing the source folder. Do not remove an unrelated marketplace. Existing standalone skill installations still work and can overlap with the plugin.

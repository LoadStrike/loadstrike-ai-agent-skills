param(
    [Parameter(Mandatory = $true)]
    [ValidateSet("generic", "claude", "gemini", "cursor", "windsurf", "github-copilot", "roo", "continue")]
    [string]$Agent,

    [Parameter(Mandatory = $true)]
    [string]$ProjectRoot
)

$ErrorActionPreference = "Stop"

$repoRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$rulesRoot = Join-Path $repoRoot "agent-rules"
if (-not (Test-Path -LiteralPath $ProjectRoot)) {
    New-Item -ItemType Directory -Force -Path $ProjectRoot | Out-Null
}
$resolvedProject = (Resolve-Path -LiteralPath $ProjectRoot).Path

function Copy-RuleFile($fromRelative, $toRelative) {
    $source = Join-Path $rulesRoot $fromRelative
    $target = Join-Path $resolvedProject $toRelative
    $targetDir = Split-Path -Parent $target
    New-Item -ItemType Directory -Force -Path $targetDir | Out-Null
    Copy-Item -Force -LiteralPath $source -Destination $target
    Write-Host "Installed $source -> $target"
}

switch ($Agent) {
    "generic" { Copy-RuleFile "generic\AGENTS.md" "AGENTS.md" }
    "claude" { Copy-RuleFile "claude\CLAUDE.md" "CLAUDE.md" }
    "gemini" { Copy-RuleFile "gemini\GEMINI.md" "GEMINI.md" }
    "cursor" { Copy-RuleFile "cursor\.cursor\rules\loadstrike-sdk.mdc" ".cursor\rules\loadstrike-sdk.mdc" }
    "windsurf" { Copy-RuleFile "windsurf\loadstrike-sdk.md" ".windsurf\rules\loadstrike-sdk.md" }
    "github-copilot" { Copy-RuleFile "github-copilot\.github\copilot-instructions.md" ".github\copilot-instructions.md" }
    "roo" { Copy-RuleFile "roo\.roo\rules\loadstrike-sdk.md" ".roo\rules\loadstrike-sdk.md" }
    "continue" { Copy-RuleFile "continue\loadstrike-sdk.md" ".continue\loadstrike-sdk.md" }
}

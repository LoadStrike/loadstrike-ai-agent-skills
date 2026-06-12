param(
    [string]$TargetRoot = $(Join-Path $HOME ".claude\skills")
)

$ErrorActionPreference = "Stop"

$repoRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$source = Join-Path $repoRoot "agent-skills\loadstrike-sdk-load-testing"
$target = Join-Path $TargetRoot "loadstrike-sdk-load-testing"

if (-not (Test-Path $source)) {
    throw "Skill source not found: $source"
}

New-Item -ItemType Directory -Force -Path $TargetRoot | Out-Null
if (Test-Path $target) {
    Remove-Item -Recurse -Force -LiteralPath $target
}
Copy-Item -Recurse -Force -LiteralPath $source -Destination $target

Write-Host "Installed LoadStrike Claude-style skill to $target"

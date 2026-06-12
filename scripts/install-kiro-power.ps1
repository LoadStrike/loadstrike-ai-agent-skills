param(
    [Parameter(Mandatory = $false)]
    [string]$TargetPowerRoot = "",

    [switch]$InstallGlobalSteering
)

$ErrorActionPreference = "Stop"

$repoRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$source = Join-Path $repoRoot "kiro\loadstrike-sdk-load-testing"

if (-not (Test-Path $source)) {
    throw "Kiro Power source not found: $source"
}

if ([string]::IsNullOrWhiteSpace($TargetPowerRoot)) {
    Write-Host "Kiro can import this Power from: $source"
    Write-Host "Pass -TargetPowerRoot to copy it to a specific Kiro powers directory."
} else {
    $target = Join-Path $TargetPowerRoot "loadstrike-sdk-load-testing"
    New-Item -ItemType Directory -Force -Path $TargetPowerRoot | Out-Null
    if (Test-Path $target) {
        Remove-Item -Recurse -Force -LiteralPath $target
    }
    Copy-Item -Recurse -Force -LiteralPath $source -Destination $target
    Write-Host "Installed LoadStrike Kiro Power to $target"
}

if ($InstallGlobalSteering) {
    $steeringRoot = Join-Path $HOME ".kiro\steering"
    New-Item -ItemType Directory -Force -Path $steeringRoot | Out-Null
    Copy-Item -Force -LiteralPath (Join-Path $source "steering\*.md") -Destination $steeringRoot
    Write-Host "Installed LoadStrike Kiro steering files to $steeringRoot"
}

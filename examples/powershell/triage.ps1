#!/usr/bin/env pwsh
# Read-only MSP morning triage: license pool, paused forwarding, and bulk migrations that need attention.
# Needs only a migrations:read MSP key. It never changes anything.
#   ./triage.ps1          Markdown report
#   ./triage.ps1 -Json    machine-readable
param([switch]$Json)
Import-Module "$PSScriptRoot/Migrata.psm1" -Force
$ErrorActionPreference = 'Stop'
$needs = 'failed', 'completedwitherrors', 'awaiting_authorization', 'cancelled'

$clients = @(ConvertTo-MigrataList (Invoke-MigrataTool list_msp_clients))
$bulk = @()
for ($page = 0; $page -lt 10; $page++) {
    $batch = @(ConvertTo-MigrataList (Invoke-MigrataTool list_bulk_migrations @{ limit = 100; offset = $page * 100 }))
    $bulk += $batch
    if ($batch.Count -lt 100) { break }
}
$pool = Invoke-MigrataTool get_msp_license_pool
$paused = @(ConvertTo-MigrataList (Invoke-MigrataTool list_msp_paused_forwarding))
$name = @{}; foreach ($c in $clients) { $name[$c.id] = if ($c.name) { $c.name } else { $c.id } }
$attention = @($bulk | Where-Object { $needs -contains ([string]$_.status).ToLower() -or $_.failed -gt 0 })

if ($Json) {
    [pscustomobject]@{ clients = $clients.Count; bulkByStatus = ($bulk | Group-Object status | ForEach-Object { @{ ($_.Name) = $_.Count } }); attention = $attention; licensePool = $pool; pausedForwarding = $paused } | ConvertTo-Json -Depth 10
    return
}
"# MSP triage`n`n$($clients.Count) client organizations, $($bulk.Count) bulk migrations.`n`n## Bulk migrations by status"
$bulk | Group-Object status | ForEach-Object { "- $($_.Name): $($_.Count)" }
"`n## Needs attention"
if (-not $attention) { 'Nothing.' }
foreach ($b in $attention) {
    $who = if ($name[$b.clientOrganizationId]) { $name[$b.clientOrganizationId] } elseif ($b.clientOrganizationId) { $b.clientOrganizationId } else { 'no client' }
    $prod = if ($b.product) { $b.product } else { '?' }
    "- $($b.id) ($prod, $who): $($b.status)" + $(if ($b.failed) { ", $($b.failed) failed" } else { '' })
}
"`n## License pool`n``````json`n$($pool | ConvertTo-Json -Depth 10)`n```````n`n## Paused JustForwarding pairs"
if (-not $paused) { 'None.' }
foreach ($p in $paused) { "- $($p.id): $($p.pair)" + $(if ($null -ne $p.daysUntilDeletion) { " (deleted in $($p.daysUntilDeletion) days)" } else { '' }) }
"`nFor failed rows: ./cli.ps1 call export_bulk_failed_csv '{`"id`":`"<bulk id>`"}'"

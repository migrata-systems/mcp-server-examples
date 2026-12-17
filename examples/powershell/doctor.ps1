#!/usr/bin/env pwsh
# Checks that your key, endpoint and scopes are ready, and says what to do next.
Import-Module "$PSScriptRoot/Migrata.psm1" -Force
function ok($m)   { "  [ok]   $m" }
function warn($m) { "  [warn] $m" }
$cfg = Get-MigrataConfig
"Endpoint: $($cfg.Url)"
if ($cfg.Url -match '//api\.migrata\.systems') { '  Production endpoint: mutating tools will affect real migrations and billing.' }
try { $tools = @(Get-MigrataTools); ok "API key accepted, $($tools.Count) tools visible" }
catch { "  [fail] $_"; '  Check the key, and that it is a key for this endpoint (test keys only work on the test endpoint).'; exit 1 }
$names = $tools.name
foreach ($s in @(@('migrations:read', 'get_migration'), @('credentials:validate', 'validate_mail_credentials'), @('migrations:create', 'create_mail_migration'))) {
    if ($names -contains $s[1]) { ok "$($s[0]): granted" } else { warn "$($s[0]): not granted" }
}
if ($names -contains 'create_mail_migration') { warn 'This key can create and spend. Give reporting agents a migrations:read-only key.' }
try { $r = @(Get-MigrataResources); ok "$($r.Count) documentation resources: $($r.uri -join ', ')" } catch { warn "resources/list failed: $_" }
if ($names -contains 'list_msp_clients') {
    try { $null = Invoke-MigrataTool list_msp_clients; ok 'MSP key confirmed (list_msp_clients works)' }
    catch { warn "MSP tools are listed but list_msp_clients failed: $_" }
} else { warn 'No MSP tools visible: this is not an approved MSP key, or the key lacks migrations:read.' }
if ($tools.Count -eq 44) { ok 'All 44 tools visible: this is a full-access MSP key' }
"`nNext: ./triage.ps1  (read-only morning report)"

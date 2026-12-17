#!/usr/bin/env pwsh
# Generic command line for the Migrata MCP server.
#   ./cli.ps1 tools
#   ./cli.ps1 resources
#   ./cli.ps1 read migrata://docs/providers
#   ./cli.ps1 call get_migration '{"id":"mig_abc123"}'
param([Parameter(Mandatory, Position = 0)][ValidateSet('tools', 'resources', 'read', 'call')][string]$Command,
      [Parameter(Position = 1)][string]$Arg1, [Parameter(Position = 2)][string]$Arg2)
Import-Module "$PSScriptRoot/Migrata.psm1" -Force
$ErrorActionPreference = 'Stop'
switch ($Command) {
    'tools'     { Get-MigrataTools | ForEach-Object { '{0,-32} {1}' -f $_.name, (($_.description -split "`n")[0]) } }
    'resources' { Get-MigrataResources | ForEach-Object { '{0,-32} {1}' -f $_.uri, $_.name } }
    'read'      { Read-MigrataResource $Arg1 }
    'call'      {
        $a = @{}; if ($Arg2) { ($Arg2 | ConvertFrom-Json).PSObject.Properties | ForEach-Object { $a[$_.Name] = $_.Value } }
        $out = Invoke-MigrataTool $Arg1 $a
        if ($out -is [string]) { $out } else { $out | ConvertTo-Json -Depth 20 }
    }
}

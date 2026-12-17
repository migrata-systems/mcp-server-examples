# Minimal Migrata MCP client for PowerShell 7+ (and Windows PowerShell 5.1). No modules needed.
# The server is stateless Streamable HTTP: each call is one POST of a JSON-RPC message.
$script:DefaultUrl = 'https://test.api.migrata.systems/mcp'   # sandbox on purpose
$script:NextId = 1

function Get-MigrataConfig {
    $key = $env:MIGRATA_API_KEY
    if (-not $key) { throw 'Set MIGRATA_API_KEY (see .env.example)' }
    $url = if ($env:MIGRATA_MCP_URL) { $env:MIGRATA_MCP_URL } else { $script:DefaultUrl }
    [pscustomobject]@{ Url = $url; Key = $key }
}

function Invoke-MigrataRpc {
    param([Parameter(Mandatory)][string]$Method, [hashtable]$Params = @{})
    $cfg = Get-MigrataConfig
    $id = $script:NextId++
    $body = @{ jsonrpc = '2.0'; id = $id; method = $Method; params = $Params } | ConvertTo-Json -Depth 20 -Compress
    $headers = @{ 'X-Api-Key' = $cfg.Key; Accept = 'application/json, text/event-stream' }
    for ($attempt = 0; ; $attempt++) {
        try {
            $res = Invoke-WebRequest -Uri $cfg.Url -Method Post -Body $body -ContentType 'application/json' -Headers $headers -UseBasicParsing
            break
        } catch {
            $status = [int]($_.Exception.Response.StatusCode)
            # 429 (60 requests/minute) and 5xx are worth retrying.
            if (($status -eq 429 -or $status -ge 500) -and $attempt -lt 4) { Start-Sleep -Seconds ([math]::Pow(2, $attempt)); continue }
            throw "HTTP ${status}: $($_.ErrorDetails.Message)"
        }
    }
    $text = if ($res.Content -is [byte[]]) { [Text.Encoding]::UTF8.GetString($res.Content) } else { [string]$res.Content }
    if (([string]$res.Headers['Content-Type']) -like '*text/event-stream*') {
        # The JSON-RPC message arrives as one or more "data:" lines.
        $msgs = $text -split "`r?`n" | Where-Object { $_ -like 'data:*' } | ForEach-Object { $_.Substring(5).Trim() | ConvertFrom-Json }
        $msg = @($msgs | Where-Object { $_.id -eq $id })[0]
        if (-not $msg) { $msg = @($msgs)[-1] }
    } else { $msg = $text | ConvertFrom-Json }
    if ($msg.error) { throw "MCP error $($msg.error.code): $($msg.error.message)" }
    $msg.result
}

function Get-MigrataTools { (Invoke-MigrataRpc 'tools/list').tools }
function Get-MigrataResources { (Invoke-MigrataRpc 'resources/list').resources }
function Read-MigrataResource([string]$Uri) { ((Invoke-MigrataRpc 'resources/read' @{ uri = $Uri }).contents | ForEach-Object text) -join "`n" }

# Calls a tool; returns parsed JSON (or raw text such as CSV). Throws when the tool reports isError.
function Invoke-MigrataTool {
    param([Parameter(Mandatory)][string]$Name, [hashtable]$Arguments = @{})
    $r = Invoke-MigrataRpc 'tools/call' @{ name = $Name; arguments = $Arguments }
    $text = (@($r.content) | Where-Object type -eq 'text' | ForEach-Object text) -join "`n"
    try { $value = $text | ConvertFrom-Json -ErrorAction Stop } catch { $value = $text }
    if ($r.isError) { throw "$Name failed: $text" }
    # PowerShell unrolls arrays on output; callers wrap results in @() when they expect a list.
    $value
}

# Tool results are sometimes a bare array and sometimes an object wrapping one.
function ConvertTo-MigrataList($Value) {
    if ($Value -is [array]) { return $Value }
    if ($Value -is [pscustomobject]) { foreach ($p in $Value.PSObject.Properties) { if ($p.Value -is [array]) { return $p.Value } } }
    @()
}

Export-ModuleMember -Function *-Migrata*

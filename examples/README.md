# Code examples

Every example is a dependency-free, single-purpose client for the stateless Streamable HTTP endpoint: one POST per JSON-RPC message, JSON or event-stream responses both handled, retry on `429` and `5xx`.

All of them default to `https://api.migrata.systems/mcp` and read `MIGRATA_API_KEY` (and optionally `MIGRATA_MCP_URL`).

## Generic command line (every language)

`tools`, `resources`, `read <uri>`, `call <tool> [json-args]`.

| Language | Folder | Run |
|---|---|---|
| Node.js 18+ | [`node`](node/) | `node cli.mjs tools` |
| Python 3.9+ | [`python`](python/) | `python cli.py tools` |
| PowerShell 7 | [`powershell`](powershell/) | `./cli.ps1 tools` |
| Go 1.21+ | [`go`](go/) | `go run . tools` |
| C# (.NET 8+) | [`csharp`](csharp/) | `dotnet run -- tools` |
| Java 17+ | [`java`](java/) | `java Migrata.java tools` |
| Shell + curl | [`shell`](shell/) | `./mcp.sh tools` |

## MSP tools (Node.js, Python and PowerShell)

| Script | What |
|---|---|
| `doctor` | Checks key, endpoint, scopes, MSP status. Tells you what to do next |
| `triage` | Read-only morning report: bulk migrations needing attention, license pool, paused forwarding. `--json` for machine output |

Use the Node.js or Python client as a library to build your own: `McpClient().call("get_bulk_migration", {"id": "blk_9f2a"})` returns parsed JSON and raises on `isError`.

## Try without a key

```bash
node ../mock-server/server.mjs &
export MIGRATA_MCP_URL=http://127.0.0.1:8787/mcp MIGRATA_API_KEY=demo
node node/triage.mjs
```
The mock serves illustrative data. It is not the real API, and the real tools' response shapes may differ: the triage scripts read fields defensively and fall back to printing what they get.

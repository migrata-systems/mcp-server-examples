#!/usr/bin/env bash
# Generic command line for the Migrata MCP server using only curl (jq optional, for pretty output).
#   ./mcp.sh tools
#   ./mcp.sh resources
#   ./mcp.sh read migrata://docs/providers
#   ./mcp.sh call get_migration '{"id":"mig_abc123"}'
set -euo pipefail
URL="${MIGRATA_MCP_URL:-https://test.api.migrata.systems/mcp}"   # sandbox on purpose
: "${MIGRATA_API_KEY:?Set MIGRATA_API_KEY (see .env.example)}"

case "${1:-}" in
  tools)     method=tools/list;     params='{}' ;;
  resources) method=resources/list; params='{}' ;;
  read)      method=resources/read; params="{\"uri\":\"${2:?uri}\"}" ;;
  call)      method=tools/call;     params="{\"name\":\"${2:?tool}\",\"arguments\":${3:-{\}}}" ;;
  *) echo "usage: tools | resources | read <uri> | call <tool> [json-args]" >&2; exit 2 ;;
esac

# --retry covers 429 and 5xx (60 requests/minute limit); curl honours Retry-After.
resp=$(curl -sS --retry 4 --fail-with-body "$URL" \
  -H "Content-Type: application/json" -H "Accept: application/json, text/event-stream" \
  -H "X-Api-Key: $MIGRATA_API_KEY" \
  -d "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"$method\",\"params\":$params}")

# The server may answer with plain JSON or a text/event-stream; keep only the JSON-RPC message.
case "$resp" in data:*|event:*) resp=$(printf '%s\n' "$resp" | sed -n 's/^data: *//p' | tail -n 1) ;; esac
if command -v jq >/dev/null; then printf '%s\n' "$resp" | jq .; else printf '%s\n' "$resp"; fi

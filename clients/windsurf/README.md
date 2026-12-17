# Windsurf

Add this to `~/.codeium/windsurf/mcp_config.json` (or use Windsurf's MCP panel):

```json
{
  "mcpServers": {
    "migrata-systems": {
      "serverUrl": "https://test.api.migrata.systems/mcp",
      "headers": { "X-Api-Key": "${env:MIGRATA_API_KEY}" }
    }
  }
}
```

Rules: `node scripts/install-agent-files.mjs windsurf <your-project>`.

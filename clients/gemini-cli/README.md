# Gemini CLI

```bash
gemini mcp add --transport http --header "X-Api-Key: $MIGRATA_API_KEY" migrata-systems https://test.api.migrata.systems/mcp
```

Or in `~/.gemini/settings.json`:

```json
{
  "mcpServers": {
    "migrata-systems": {
      "httpUrl": "https://test.api.migrata.systems/mcp",
      "headers": { "X-Api-Key": "$MIGRATA_API_KEY" }
    }
  }
}
```

Instructions: `node scripts/install-agent-files.mjs gemini <your-project>`.

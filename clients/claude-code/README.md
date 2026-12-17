# Claude Code

Add the server once from your terminal:

```bash
claude mcp add --transport http migrata https://api.migrata.systems/mcp \
  --header "X-Api-Key: $MIGRATA_API_KEY"
```

Use `https://test.api.migrata.systems/mcp` with a test API key to try it safely first.

Then ask, for example: *"Validate the IMAP credentials for billing@oldhost.com and billing@newhost.com."*

# Cursor

Copy [`mcp.json`](mcp.json) to `.cursor/mcp.json` (this project) or `~/.cursor/mcp.json` (all projects) and set `MIGRATA_API_KEY` in the environment Cursor starts from. It points at the **sandbox**; change the URL to `https://api.migrata.systems/mcp` for production.

Rules: `node scripts/install-agent-files.mjs cursor <your-project>`.

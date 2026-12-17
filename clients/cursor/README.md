# Cursor

Copy [`mcp.json`](mcp.json) to `.cursor/mcp.json` (this project) or `~/.cursor/mcp.json` (all projects) and set `MIGRATA_API_KEY` in the environment Cursor starts from. It points at `https://api.migrata.systems/mcp`. Start with a read-only key.

Rules: `node scripts/install-agent-files.mjs cursor <your-project>`.

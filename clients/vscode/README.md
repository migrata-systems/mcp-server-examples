# VS Code (GitHub Copilot agent mode)

Copy [`mcp.json`](mcp.json) to `.vscode/mcp.json`. VS Code asks for the key when the server first starts and keeps it out of the file, so the file is safe to commit. It points at `https://api.migrata.systems/mcp`. Start with a read-only key.

Instructions: `node scripts/install-agent-files.mjs copilot <your-project>`.

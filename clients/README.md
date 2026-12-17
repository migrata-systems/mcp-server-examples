# Connect a client

All clients need two things: the URL and your API key in a header.

| | |
|---|---|
| Sandbox | `https://test.api.migrata.systems/mcp` (test keys) |
| Production | `https://api.migrata.systems/mcp` (production keys) |
| Header | `X-Api-Key: <key>`, or `Authorization: Bearer <key>` for clients that only offer a bearer token |

| Client | Guide |
|---|---|
| Claude Code | [`claude-code`](claude-code/) |
| Claude Desktop | [`claude-desktop`](claude-desktop/) |
| Cursor | [`cursor`](cursor/) |
| VS Code (Copilot agent mode) | [`vscode`](vscode/) |
| Windsurf | [`windsurf`](windsurf/) |
| Gemini CLI | [`gemini-cli`](gemini-cli/) |
| Anything else that speaks Streamable HTTP (Antigravity, custom agents) | Use the URL and header above. For code, see [`examples/`](../examples/). |

Hosted chat products (for example ChatGPT or claude.ai connectors) only work if they let you set a bearer token or custom header for a remote server. Client settings change often: if a format here no longer matches, follow the client's own docs for "remote MCP server with headers" and use the URL and header from the table.

**All configs here point at the sandbox.** Switch to production deliberately.

Smoke-test any key before configuring a client: `node examples/node/doctor.mjs`.

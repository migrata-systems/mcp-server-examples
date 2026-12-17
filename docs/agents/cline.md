# Connect Cline to the Migrata MCP server

> Cline is an open-source coding agent for VS Code. Its MCP settings live in cline_mcp_settings.json.

## Connect
In Cline, open **MCP Servers → Configure** and add:

```json
{
  "mcpServers": {
    "migrata-systems": {
      "type": "streamableHttp",
      "url": "https://test.api.migrata.systems/mcp",
      "headers": { "X-Api-Key": "YOUR_MIGRATA_TEST_API_KEY" }
    }
  }
}
```
`"type": "streamableHttp"` matters: without it Cline falls back to the legacy SSE transport, which does not work with this endpoint. This file is local to your machine and not part of your project: do not commit it. Cline also has a CLI route (`cline mcp add <name> <url> --transport http --header "..."`), see [Cline's remote server docs](https://docs.cline.bot/mcp/connecting-to-a-remote-server).

## Rules
```bash
node scripts/install-agent-files.mjs cline ~/work/my-project    # writes .clinerules/migrata-mcp.md
```
In Cline, keep **auto-approve off** for the Migrata server's tools, or at most for the read-only ones.

## Before you trust it with production

- Connect the **sandbox** first (`https://test.api.migrata.systems/mcp`, test key), run `node examples/node/doctor.mjs`, then switch.
- Give the agent a **`migrations:read`** key until you want it to create or start jobs. Keys decide which tools exist (see [security](../security.md)).
- Keep confirmations on for destructive tools: `start_bulk_migration`, `resume_msp_forwarding`, `flush_bulk_mail_park`, `cancel_bulk_migration`, `delete_bulk_migration`.
- Add the rules in [`agents/core.md`](../../agents/core.md) (short version: [`agents/short.md`](../../agents/short.md)) and the prompts in [`prompts/`](../../prompts/README.md). Tool list: [`docs/tools.md`](../tools.md).

*Part of [mcp-server-examples](../../README.md): an MCP server for email, file, calendar and contact migrations (Microsoft 365, Google Workspace, Gmail, IMAP, Dropbox, OneDrive, SharePoint and more) for MSPs and developers.*

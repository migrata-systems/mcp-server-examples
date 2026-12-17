# Use the Migrata MCP server with Perplexity Computer

> Perplexity supports custom remote MCP connectors, set up by a project or workspace admin.

## Connect
In Perplexity: **+ Add → Add custom connector**, then the server URL `https://test.api.migrata.systems/mcp`. Custom remote connectors need a plan that includes them, and on Enterprise an admin must allow members to add custom connectors. If the form offers a bearer token or custom header, use `Authorization: Bearer <key>` or `X-Api-Key`. If it only supports OAuth or no authentication, this server cannot be added there yet, because Migrata authenticates with API keys.

## Instructions
Paste [`agents/short.md`](../../agents/short.md) into the Space or project instructions, and start with a read-only key.

Sources: [Perplexity connectors](https://docs.perplexity.ai/docs/agent-api/tools/connectors), [Computer MCP](https://docs.perplexity.ai/docs/getting-started/integrations/computer-mcp-server).

## Before you trust it with production

- Connect the **sandbox** first (`https://test.api.migrata.systems/mcp`, test key), run `node examples/node/doctor.mjs`, then switch.
- Give the agent a **`migrations:read`** key until you want it to create or start jobs. Keys decide which tools exist (see [security](../security.md)).
- Keep confirmations on for destructive tools: `start_bulk_migration`, `resume_msp_forwarding`, `flush_bulk_mail_park`, `cancel_bulk_migration`, `delete_bulk_migration`.
- Add the rules in [`agents/core.md`](../../agents/core.md) (short version: [`agents/short.md`](../../agents/short.md)) and the prompts in [`prompts/`](../../prompts/README.md). Tool list: [`docs/tools.md`](../tools.md).

*Part of [mcp-server-examples](../../README.md): an MCP server for email, file, calendar and contact migrations (Microsoft 365, Google Workspace, Gmail, IMAP, Dropbox, OneDrive, SharePoint and more) for MSPs and developers.*

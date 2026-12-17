# Use the Migrata MCP server with ChatGPT Dots and ChatGPT agents

> ChatGPT's always-on agents (Dots) and ChatGPT's connectors can use remote MCP servers.

## Connect
In ChatGPT, add the server through **Settings → Connectors** (developer mode / custom connector) or, for Dots, through the app or plugin route OpenAI documents for your own API. URL `https://test.api.migrata.systems/mcp`. These surfaces change often, and some only support OAuth or no authentication: they need a way to send `X-Api-Key` or a bearer token. If yours has none, use another client from [`clients/`](../../clients/README.md).

Other ChatGPT work-style agent surfaces (workspace agents and similar) follow the same pattern: remote MCP URL, key as a bearer token or header, instructions pasted in. Product names are still moving, so look for "custom MCP" or "connector" in the admin settings.

## Because it runs unattended
Use a `migrations:read` key for anything proactive. See [Claude Duet](claude-duet.md) for the guardrail wording; it applies verbatim.

## Instructions
Paste [`agents/short.md`](../../agents/short.md) into the project or custom instructions.

## Before you trust it with production

- Connect the **sandbox** first (`https://test.api.migrata.systems/mcp`, test key), run `node examples/node/doctor.mjs`, then switch.
- Give the agent a **`migrations:read`** key until you want it to create or start jobs. Keys decide which tools exist (see [security](../security.md)).
- Keep confirmations on for destructive tools: `start_bulk_migration`, `resume_msp_forwarding`, `flush_bulk_mail_park`, `cancel_bulk_migration`, `delete_bulk_migration`.
- Add the rules in [`agents/core.md`](../../agents/core.md) (short version: [`agents/short.md`](../../agents/short.md)) and the prompts in [`prompts/`](../../prompts/README.md). Tool list: [`docs/tools.md`](../tools.md).

*Part of [mcp-server-examples](../../README.md): an MCP server for email, file, calendar and contact migrations (Microsoft 365, Google Workspace, Gmail, IMAP, Dropbox, OneDrive, SharePoint and more) for MSPs and developers.*

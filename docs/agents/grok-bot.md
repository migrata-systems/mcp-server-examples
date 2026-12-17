# Connect Grok Bot (Grok) to the Migrata MCP server

> Grok supports custom MCP connectors from grok.com/connectors. The server must be publicly reachable, which Migrata's endpoint is.

## Connect
1. Open [grok.com/connectors](https://grok.com/connectors) and choose **New Connector → Custom**.
2. Server URL: `https://test.api.migrata.systems/mcp`.
3. Authentication: add `X-Api-Key` (or an `Authorization: Bearer` token) with your key.
4. On Business and Enterprise plans an admin may need to provision the connector first.

## Instructions
Paste [`agents/short.md`](../../agents/short.md) into Grok's custom instructions. For code, xAI's API also accepts MCP tools; follow [xAI's connector docs](https://docs.x.ai/grok/connectors).

## Before you trust it with production

- Connect the **sandbox** first (`https://test.api.migrata.systems/mcp`, test key), run `node examples/node/doctor.mjs`, then switch.
- Give the agent a **`migrations:read`** key until you want it to create or start jobs. Keys decide which tools exist (see [security](../security.md)).
- Keep confirmations on for destructive tools: `start_bulk_migration`, `resume_msp_forwarding`, `flush_bulk_mail_park`, `cancel_bulk_migration`, `delete_bulk_migration`.
- Add the rules in [`agents/core.md`](../../agents/core.md) (short version: [`agents/short.md`](../../agents/short.md)) and the prompts in [`prompts/`](../../prompts/README.md). Tool list: [`docs/tools.md`](../tools.md).

*Part of [mcp-server-examples](../../README.md): an MCP server for email, file, calendar and contact migrations (Microsoft 365, Google Workspace, Gmail, IMAP, Dropbox, OneDrive, SharePoint and more) for MSPs and developers.*

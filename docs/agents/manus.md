# Connect Manus to the Migrata MCP server

> Manus can add remote MCP servers as custom connectors, with a custom header for API keys.

## Connect
**Settings → Connectors → Custom MCP → Direct configuration** (or *Add MCP by URL*):

| Field | Value |
|---|---|
| Name | `migrata-systems` |
| Server URL | `https://test.api.migrata.systems/mcp` |
| Transport | HTTP (Streamable) |
| Header | `X-Api-Key` = your key (or `Authorization` = `Bearer <key>`) |

## Instructions
Paste [`agents/short.md`](../../agents/short.md) into your Manus project or custom instructions. Manus works autonomously, so be explicit: *"Never start, resume, cancel or delete anything without asking me first."*

Menu names change between releases. See [Manus connectors](https://manus.im/features/connectors).

## Before you trust it with production

- Connect the **sandbox** first (`https://test.api.migrata.systems/mcp`, test key), run `node examples/node/doctor.mjs`, then switch.
- Give the agent a **`migrations:read`** key until you want it to create or start jobs. Keys decide which tools exist (see [security](../security.md)).
- Keep confirmations on for destructive tools: `start_bulk_migration`, `resume_msp_forwarding`, `flush_bulk_mail_park`, `cancel_bulk_migration`, `delete_bulk_migration`.
- Add the rules in [`agents/core.md`](../../agents/core.md) (short version: [`agents/short.md`](../../agents/short.md)) and the prompts in [`prompts/`](../../prompts/README.md). Tool list: [`docs/tools.md`](../tools.md).

*Part of [mcp-server-examples](../../README.md): an MCP server for email, file, calendar and contact migrations (Microsoft 365, Google Workspace, Gmail, IMAP, Dropbox, OneDrive, SharePoint and more) for MSPs and developers.*

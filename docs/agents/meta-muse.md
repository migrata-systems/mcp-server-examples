# Use the Migrata MCP server with Meta Muse

> Meta's Muse agent connects to remote MCP servers; setup is conversational.

## Connect
Muse has no manual "add MCP server" form in the sources available. Ask it in plain language, for example:

> *Create a custom connector to the MCP server at `https://test.api.migrata.systems/mcp`. It authenticates with an `X-Api-Key` header.*

Give the key only where Muse's own connector prompt asks for it, never in the chat text. If Muse cannot send a custom header or bearer token, it cannot reach this server yet.

## Instructions
Paste [`agents/short.md`](../../agents/short.md) as a first message or into saved preferences.

This is the least documented of the integrations here. Check [Meta's developer pages](https://developer.meta.com/ai/models/muse-spark/) for the current connector flow.

## Before you trust it with production

- Connect the **sandbox** first (`https://test.api.migrata.systems/mcp`, test key), run `node examples/node/doctor.mjs`, then switch.
- Give the agent a **`migrations:read`** key until you want it to create or start jobs. Keys decide which tools exist (see [security](../security.md)).
- Keep confirmations on for destructive tools: `start_bulk_migration`, `resume_msp_forwarding`, `flush_bulk_mail_park`, `cancel_bulk_migration`, `delete_bulk_migration`.
- Add the rules in [`agents/core.md`](../../agents/core.md) (short version: [`agents/short.md`](../../agents/short.md)) and the prompts in [`prompts/`](../../prompts/README.md). Tool list: [`docs/tools.md`](../tools.md).

*Part of [mcp-server-examples](../../README.md): an MCP server for email, file, calendar and contact migrations (Microsoft 365, Google Workspace, Gmail, IMAP, Dropbox, OneDrive, SharePoint and more) for MSPs and developers.*

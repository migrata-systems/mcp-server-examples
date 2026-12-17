# Use the Migrata MCP server with Claude Duet

> Claude Duet is Anthropic's proactive, always-on agent. It uses MCP servers rather than a proprietary connector registry.

## Connect
Add Migrata as a remote MCP server from Duet's connector or MCP settings: URL `https://test.api.migrata.systems/mcp`, header `X-Api-Key: <key>` (or `Authorization: Bearer <key>`). Menu names are changing while Duet is in preview.

## Because it runs unattended
A proactive agent acts while you are away, so the safety defaults matter more here than anywhere:
- Give it a **`migrations:read` key**. It can then triage, report and draft updates but cannot spend or start anything.
- Use a separate create-capable key only in a session where you are present.
- Put this rule at the top of its instructions: *"Never start, resume, cancel, flush or delete a Migrata migration unless I confirmed it in this conversation."*

Good scheduled jobs for it: the [morning triage](../../skills/migrata-msp-morning-triage/SKILL.md) and the weekly paused-forwarding check.

## Before you trust it with production

- Connect the **sandbox** first (`https://test.api.migrata.systems/mcp`, test key), run `node examples/node/doctor.mjs`, then switch.
- Give the agent a **`migrations:read`** key until you want it to create or start jobs. Keys decide which tools exist (see [security](../security.md)).
- Keep confirmations on for destructive tools: `start_bulk_migration`, `resume_msp_forwarding`, `flush_bulk_mail_park`, `cancel_bulk_migration`, `delete_bulk_migration`.
- Add the rules in [`agents/core.md`](../../agents/core.md) (short version: [`agents/short.md`](../../agents/short.md)) and the prompts in [`prompts/`](../../prompts/README.md). Tool list: [`docs/tools.md`](../tools.md).

*Part of [mcp-server-examples](../../README.md): an MCP server for email, file, calendar and contact migrations (Microsoft 365, Google Workspace, Gmail, IMAP, Dropbox, OneDrive, SharePoint and more) for MSPs and developers.*

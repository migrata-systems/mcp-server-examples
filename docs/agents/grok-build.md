# Use the Migrata MCP server from Grok Build

> Grok Build is xAI's terminal coding agent. It reads AGENTS.md and supports your own MCP servers.

## Connect
Grok Build supports "bring your own MCP" servers and reads `AGENTS.md`, skills and hooks. Add a Streamable HTTP server with URL `https://test.api.migrata.systems/mcp` and header `X-Api-Key: <key>` (or `Authorization: Bearer <key>`) using the MCP settings described in xAI's CLI docs at [x.ai/cli](https://x.ai/cli). The exact command and file names are version-specific, so follow those docs rather than a copy here.

## Instructions
```bash
node scripts/install-agent-files.mjs grok ~/work/my-project    # writes AGENTS.md
```
Then ask: *"Run the Migrata morning triage."*

## Note
Access tiers for Grok Build have varied between announcements; check xAI's page for what your plan includes.

## Before you trust it with production

- Connect the **sandbox** first (`https://test.api.migrata.systems/mcp`, test key), run `node examples/node/doctor.mjs`, then switch.
- Give the agent a **`migrations:read`** key until you want it to create or start jobs. Keys decide which tools exist (see [security](../security.md)).
- Keep confirmations on for destructive tools: `start_bulk_migration`, `resume_msp_forwarding`, `flush_bulk_mail_park`, `cancel_bulk_migration`, `delete_bulk_migration`.
- Add the rules in [`agents/core.md`](../../agents/core.md) (short version: [`agents/short.md`](../../agents/short.md)) and the prompts in [`prompts/`](../../prompts/README.md). Tool list: [`docs/tools.md`](../tools.md).

*Part of [mcp-server-examples](../../README.md): an MCP server for email, file, calendar and contact migrations (Microsoft 365, Google Workspace, Gmail, IMAP, Dropbox, OneDrive, SharePoint and more) for MSPs and developers.*

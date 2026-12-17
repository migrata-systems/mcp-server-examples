# Give Devin the Migrata MCP server for migration work

> Devin accepts custom MCP servers over STDIO, SSE and Streamable HTTP, added by an organization admin.

## Connect
1. In Devin, go to **Settings → Connections → MCP servers → Add a custom MCP** (the path has moved between releases; look under Customize / MCP if not there). Adding one needs the **Manage MCP Servers** permission; others can use *Suggest MCP Integration*.
2. Transport **HTTP (Streamable)**, URL `https://test.api.migrata.systems/mcp`.
3. Header `X-Api-Key`, value from **Devin Secrets**, not typed into a note or prompt.

## Teach it
Devin's current guidance is to put best practices in **Knowledge** and reusable procedures in **skills** (playbooks have been folded into skills). Paste [`agents/short.md`](../../agents/short.md) into a Knowledge entry triggered by "Migrata", "migration", "MSP", and add the runbooks from [`skills/`](../../skills/) as skills.

Sources: [Devin MCP docs](https://docs.devin.ai/work-with-devin/mcp), [playbooks to skills](https://docs.devin.ai/product-guides/creating-playbooks).

## Before you trust it with production

- Connect the **sandbox** first (`https://test.api.migrata.systems/mcp`, test key), run `node examples/node/doctor.mjs`, then switch.
- Give the agent a **`migrations:read`** key until you want it to create or start jobs. Keys decide which tools exist (see [security](../security.md)).
- Keep confirmations on for destructive tools: `start_bulk_migration`, `resume_msp_forwarding`, `flush_bulk_mail_park`, `cancel_bulk_migration`, `delete_bulk_migration`.
- Add the rules in [`agents/core.md`](../../agents/core.md) (short version: [`agents/short.md`](../../agents/short.md)) and the prompts in [`prompts/`](../../prompts/README.md). Tool list: [`docs/tools.md`](../tools.md).

*Part of [mcp-server-examples](../../README.md): an MCP server for email, file, calendar and contact migrations (Microsoft 365, Google Workspace, Gmail, IMAP, Dropbox, OneDrive, SharePoint and more) for MSPs and developers.*

# Use the Migrata MCP server with Gemini

> Gemini supports custom MCP servers as connected apps in the web app, as an admin-added connector in Gemini Enterprise, and in the Gemini CLI.

## Pick your Gemini
| Gemini | How |
|---|---|
| **Gemini web app** | Add a custom app / connected MCP server (web only). Google warns it does not vet custom servers: use a sandbox or read-only key |
| **Gemini Enterprise** | An admin adds a custom MCP server as a data store. Streamable HTTP only, which is what Migrata uses |
| **Gemini CLI** | Fully scriptable: see [`clients/gemini-cli`](../../clients/gemini-cli/README.md) |

URL `https://test.api.migrata.systems/mcp`, header `X-Api-Key: <key>` (or Bearer). If an interface only offers OAuth, it cannot connect to this server.

## Instructions
Gemini CLI: `node scripts/install-agent-files.mjs gemini ~/work/my-project`. In the web app, paste [`agents/short.md`](../../agents/short.md) into your saved info or Gem instructions.

Sources: [Gemini connected apps](https://support.google.com/gemini/answer/17209137), [Gemini Enterprise custom MCP](https://docs.cloud.google.com/gemini/enterprise/docs/connectors/custom-mcp-server/set-up-custom-mcp-server).

## Before you trust it with production

- Connect the **sandbox** first (`https://test.api.migrata.systems/mcp`, test key), run `node examples/node/doctor.mjs`, then switch.
- Give the agent a **`migrations:read`** key until you want it to create or start jobs. Keys decide which tools exist (see [security](../security.md)).
- Keep confirmations on for destructive tools: `start_bulk_migration`, `resume_msp_forwarding`, `flush_bulk_mail_park`, `cancel_bulk_migration`, `delete_bulk_migration`.
- Add the rules in [`agents/core.md`](../../agents/core.md) (short version: [`agents/short.md`](../../agents/short.md)) and the prompts in [`prompts/`](../../prompts/README.md). Tool list: [`docs/tools.md`](../tools.md).

*Part of [mcp-server-examples](../../README.md): an MCP server for email, file, calendar and contact migrations (Microsoft 365, Google Workspace, Gmail, IMAP, Dropbox, OneDrive, SharePoint and more) for MSPs and developers.*

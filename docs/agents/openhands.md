# Add the Migrata MCP server to OpenHands

> OpenHands is an open-source AI software engineer. It supports Streamable HTTP MCP servers in the UI and CLI.

## Connect
CLI:
```bash
openhands mcp add migrata-systems --transport http https://test.api.migrata.systems/mcp \
  --header "X-Api-Key: $MIGRATA_API_KEY"
```
The CLI stores it in `~/.openhands/mcp.json`. In the web app use **Customize → MCP Servers** and enter the URL and header.

Older OpenHands releases used `[mcp]` / `shttp_servers` in `config.toml`; current releases ignore that, so follow the [current MCP settings docs](https://docs.openhands.dev/openhands/usage/settings/mcp-settings) if you are on a recent version.

## Instructions
```bash
node scripts/install-agent-files.mjs codex ~/work/my-project    # AGENTS.md, read by OpenHands as repository guidance
```
If your version uses its own repository-instruction file, paste [`agents/core.md`](../../agents/core.md) there.

## Before you trust it with production

- Connect the **sandbox** first (`https://test.api.migrata.systems/mcp`, test key), run `node examples/node/doctor.mjs`, then switch.
- Give the agent a **`migrations:read`** key until you want it to create or start jobs. Keys decide which tools exist (see [security](../security.md)).
- Keep confirmations on for destructive tools: `start_bulk_migration`, `resume_msp_forwarding`, `flush_bulk_mail_park`, `cancel_bulk_migration`, `delete_bulk_migration`.
- Add the rules in [`agents/core.md`](../../agents/core.md) (short version: [`agents/short.md`](../../agents/short.md)) and the prompts in [`prompts/`](../../prompts/README.md). Tool list: [`docs/tools.md`](../tools.md).

*Part of [mcp-server-examples](../../README.md): an MCP server for email, file, calendar and contact migrations (Microsoft 365, Google Workspace, Gmail, IMAP, Dropbox, OneDrive, SharePoint and more) for MSPs and developers.*

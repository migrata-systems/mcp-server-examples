# Run Migrata MCP migrations from OpenAI Codex

> OpenAI Codex (CLI, IDE and app) reads MCP servers from config.toml and project instructions from AGENTS.md.

## Connect
Add this to `~/.codex/config.toml` (or `.codex/config.toml` in a trusted project):

```toml
[mcp_servers.migrata-systems]
url = "https://test.api.migrata.systems/mcp"
bearer_token_env_var = "MIGRATA_API_KEY"
```

Codex sends the token as `Authorization: Bearer <key>`, which the Migrata server accepts. Per OpenAI's docs, HTTP servers use `url` with optional `bearer_token_env_var` and `http_headers`; a literal token in the file is not supported, so keep the key in the environment. Set `MIGRATA_API_KEY` before starting Codex.

## Instructions
```bash
node scripts/install-agent-files.mjs codex ~/work/my-project    # writes AGENTS.md
```

## Skills
Codex's skill support has been changing. `skills/` uses the open `SKILL.md` format; if your Codex version loads skills from a folder, copy them there, otherwise `AGENTS.md` already carries the same rules.

Sources: [Codex MCP docs](https://developers.openai.com/codex/mcp), [config sample](https://developers.openai.com/pt-BR/docs/config-file/config-sample).

## Before you trust it with production

- Connect the **sandbox** first (`https://test.api.migrata.systems/mcp`, test key), run `node examples/node/doctor.mjs`, then switch.
- Give the agent a **`migrations:read`** key until you want it to create or start jobs. Keys decide which tools exist (see [security](../security.md)).
- Keep confirmations on for destructive tools: `start_bulk_migration`, `resume_msp_forwarding`, `flush_bulk_mail_park`, `cancel_bulk_migration`, `delete_bulk_migration`.
- Add the rules in [`agents/core.md`](../../agents/core.md) (short version: [`agents/short.md`](../../agents/short.md)) and the prompts in [`prompts/`](../../prompts/README.md). Tool list: [`docs/tools.md`](../tools.md).

*Part of [mcp-server-examples](../../README.md): an MCP server for email, file, calendar and contact migrations (Microsoft 365, Google Workspace, Gmail, IMAP, Dropbox, OneDrive, SharePoint and more) for MSPs and developers.*

# Use the Migrata MCP server with Hermes Agent

> Hermes Agent (Nous Research) loads SKILL.md skills from ~/.hermes/skills and MCP servers from config.yaml.

## Connect
```bash
hermes mcp add migrata-systems --url https://test.api.migrata.systems/mcp
hermes mcp test migrata-systems
```
or in `~/.hermes/config.yaml`:
```yaml
mcp_servers:
  migrata-systems:
    url: https://test.api.migrata.systems/mcp
    headers:
      X-Api-Key: ${MIGRATA_API_KEY}
```
Put the key in `~/.hermes/.env` (`MIGRATA_API_KEY=...`), not in `config.yaml`. If your version does not expand `${...}` in headers, run `hermes mcp test` to see; the header is the only part to adjust. Reload with `/reload-mcp`.

## Skills
Hermes skills are folders with a `SKILL.md` and YAML frontmatter, the same format as [`skills/`](../../skills/).
```bash
node scripts/install-agent-files.mjs hermes ~          # copies them to ~/.hermes/skills
```
Review any third-party skill before installing it; these are plain Markdown you can read in a minute.

Sources: [Hermes skills system](https://hermes-agent.nousresearch.com/docs/user-guide/features/skills).

## Before you trust it with production

- Connect the **sandbox** first (`https://test.api.migrata.systems/mcp`, test key), run `node examples/node/doctor.mjs`, then switch.
- Give the agent a **`migrations:read`** key until you want it to create or start jobs. Keys decide which tools exist (see [security](../security.md)).
- Keep confirmations on for destructive tools: `start_bulk_migration`, `resume_msp_forwarding`, `flush_bulk_mail_park`, `cancel_bulk_migration`, `delete_bulk_migration`.
- Add the rules in [`agents/core.md`](../../agents/core.md) (short version: [`agents/short.md`](../../agents/short.md)) and the prompts in [`prompts/`](../../prompts/README.md). Tool list: [`docs/tools.md`](../tools.md).

*Part of [mcp-server-examples](../../README.md): an MCP server for email, file, calendar and contact migrations (Microsoft 365, Google Workspace, Gmail, IMAP, Dropbox, OneDrive, SharePoint and more) for MSPs and developers.*

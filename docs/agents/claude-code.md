# Migrate email, files and calendars from Claude Code with the Migrata MCP server

> Claude Code is Anthropic's terminal coding agent. It speaks Streamable HTTP MCP and loads Agent Skills, so it gets the full toolkit.

## Connect
```bash
claude mcp add --transport http migrata-systems https://test.api.migrata.systems/mcp \
  --header "X-Api-Key: $MIGRATA_API_KEY"
claude mcp list
```
`--scope project` writes `.mcp.json` for the team (reference the key as `${MIGRATA_API_KEY}`, never paste it); `--scope user` makes it available everywhere.

## Skills and rules
```bash
node scripts/install-agent-files.mjs claude ~/work/my-project
```
This copies the seven skills to `.claude/skills/` and appends the briefing to `CLAUDE.md`. Ask: *"Run the Migrata morning triage."*

## Good for
Developers and MSP engineers who want scripting, webhooks and migrations in one session. Pair with the [`examples/`](../../examples/README.md) clients when you need code.

## Before you trust it with production

- Connect the **sandbox** first (`https://test.api.migrata.systems/mcp`, test key), run `node examples/node/doctor.mjs`, then switch.
- Give the agent a **`migrations:read`** key until you want it to create or start jobs. Keys decide which tools exist (see [security](../security.md)).
- Keep confirmations on for destructive tools: `start_bulk_migration`, `resume_msp_forwarding`, `flush_bulk_mail_park`, `cancel_bulk_migration`, `delete_bulk_migration`.
- Add the rules in [`agents/core.md`](../../agents/core.md) (short version: [`agents/short.md`](../../agents/short.md)) and the prompts in [`prompts/`](../../prompts/README.md). Tool list: [`docs/tools.md`](../tools.md).

*Part of [mcp-server-examples](../../README.md): an MCP server for email, file, calendar and contact migrations (Microsoft 365, Google Workspace, Gmail, IMAP, Dropbox, OneDrive, SharePoint and more) for MSPs and developers.*

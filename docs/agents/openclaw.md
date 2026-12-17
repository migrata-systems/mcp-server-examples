# Use the Migrata MCP server with OpenClaw

> OpenClaw discovers SKILL.md skills in .agents/skills and ~/.openclaw/skills, and supports MCP servers over HTTP transports.

## Connect
Register a Streamable HTTP MCP server named `migrata-systems` with URL `https://test.api.migrata.systems/mcp` and header `X-Api-Key: <key>`, following [OpenClaw's MCP transports docs](https://docs.openclaw.ai/cli/mcp/transports). Guides online disagree on which config file holds MCP servers and OpenClaw changes quickly, so use the official CLI or docs for the exact keys instead of copying a path from a blog.

## Skills
OpenClaw finds any `SKILL.md` under its skill roots (`<workspace>/.agents/skills`, `~/.agents/skills`, `~/.openclaw/skills`). The skills here use that format:
```bash
node scripts/install-agent-files.mjs openclaw ~/work/my-workspace    # copies them to .agents/skills
```
Treat community skills with care: read them first. These are plain Markdown with no scripts.

Source: [OpenClaw skills docs](https://docs.openclaw.ai/tools/skills.md).

## Before you trust it with production

- Connect the **sandbox** first (`https://test.api.migrata.systems/mcp`, test key), run `node examples/node/doctor.mjs`, then switch.
- Give the agent a **`migrations:read`** key until you want it to create or start jobs. Keys decide which tools exist (see [security](../security.md)).
- Keep confirmations on for destructive tools: `start_bulk_migration`, `resume_msp_forwarding`, `flush_bulk_mail_park`, `cancel_bulk_migration`, `delete_bulk_migration`.
- Add the rules in [`agents/core.md`](../../agents/core.md) (short version: [`agents/short.md`](../../agents/short.md)) and the prompts in [`prompts/`](../../prompts/README.md). Tool list: [`docs/tools.md`](../tools.md).

*Part of [mcp-server-examples](../../README.md): an MCP server for email, file, calendar and contact migrations (Microsoft 365, Google Workspace, Gmail, IMAP, Dropbox, OneDrive, SharePoint and more) for MSPs and developers.*

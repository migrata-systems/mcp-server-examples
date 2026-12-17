# Migrata Systems MCP server: examples

An **MCP server for email, file, calendar and contact migrations**, with everything an MSP or developer needs to run it from an AI assistant: client configs, ready-made agent skills, code in seven languages, a read-only dashboard and a prompt library. Migrate Microsoft 365, Google Workspace, Gmail, IMAP mailboxes, Google Drive, OneDrive, SharePoint, Dropbox, Box, S3 and more by asking.

## Works with

**Coding agents:** [Claude Code](docs/agents/claude-code.md), [OpenAI Codex](docs/agents/openai-codex.md), [Grok Build](docs/agents/grok-build.md), [Cline](docs/agents/cline.md), [OpenHands](docs/agents/openhands.md), [Devin](docs/agents/devin.md), [Hermes Agent](docs/agents/hermes.md), [OpenClaw](docs/agents/openclaw.md), Cursor, VS Code Copilot, Windsurf, Gemini CLI ([`clients/`](clients/README.md)).

**Assistants and always-on agents:** [Manus](docs/agents/manus.md), [Perplexity Computer](docs/agents/perplexity-computer.md), [Grok Bot](docs/agents/grok-bot.md), [Gemini](docs/agents/gemini-agent.md), [Meta Muse](docs/agents/meta-muse.md), [Claude Duet](docs/agents/claude-duet.md), [ChatGPT Dots and agents](docs/agents/chatgpt-dots.md), Claude Desktop.

Any client that can reach a remote MCP server over Streamable HTTP and send an API-key header or bearer token works. See [all agent guides](docs/agents/README.md).

The Migrata Systems MCP server is hosted, so there is nothing to install. It speaks stateless Streamable HTTP and sits on the same `/v1` API, scopes, pricing, rate limits and audit log as the [Public API](https://migrata.systems/api-reference). (For plain REST examples see [`api-usage-examples`](https://github.com/migrata-systems/api-usage-examples).)

| | URL |
|---|---|
| Sandbox | `https://test.api.migrata.systems/mcp` |
| Production | `https://api.migrata.systems/mcp` |

Auth: `X-Api-Key: <key>` or `Authorization: Bearer <key>`. **44 tools**, **3 documentation resources** (`migrata://docs/providers`, `…/statuses`, `…/webhooks`).

## Start here (about 15 minutes)

```bash
git clone https://github.com/migrata-systems/mcp-server-examples && cd mcp-server-examples
export MIGRATA_API_KEY=...                 # a sandbox key
node examples/node/doctor.mjs              # is my key ready? which scopes? an MSP key?
node scripts/install-agent-files.mjs claude ~/work/my-project   # skills + safety rules
```

Then add the server to your client from [`clients/`](clients/) and ask: *"Run the Migrata morning triage."* The full walk-through is in [`docs/getting-started-msp.md`](docs/getting-started-msp.md).

## What is here

| | |
|---|---|
| [`clients/`](clients/) | Ready-to-paste config for Claude Code, Claude Desktop, Cursor, VS Code, Windsurf, Gemini CLI |
| [`skills/`](skills/) | Seven skills: morning triage, bulk-migration runbook, pre-flight validation, OAuth migration, webhook debugging, licenses and forwarding, custom OAuth apps |
| [`agents/`](agents/) | The same safety rules and tool map as always-on instructions for every agent above, plus a short version to paste into chat products |
| [`docs/agents/`](docs/agents/README.md) | A setup guide per agent: Claude Code, Codex, Grok Build, Cline, OpenHands, Devin, Hermes, OpenClaw, Manus, Perplexity, Grok, Gemini, Meta Muse, Claude Duet, ChatGPT Dots |
| [`examples/`](examples/) | A dependency-free client in Node.js, Python, PowerShell, Go, C#, Java and curl. Plus `doctor` and a read-only MSP `triage` report |
| [`ui/msp-console/`](ui/msp-console/) | Local read-only dashboard: bulk migrations, failed-row CSVs, license pool, clients, webhooks |
| [`prompts/`](prompts/) | 17 ready-to-paste prompts for MSPs, developers and hosting providers |
| [`docs/`](docs/) | Getting started, [tool reference](docs/tools.md), [security checklist](docs/security.md), [troubleshooting](docs/troubleshooting.md) |
| [`mock-server/`](mock-server/) | An offline stand-in so you can try everything without a key |

## Safe by design

- **Two keys.** A `migrations:read` key for looking, a create-capable key for operators. A read-only key cannot see mutating tools.
- **Sandbox by default.** Every example and config points at the test endpoint.
- **Confirm before consequences.** Tools that start, cut over, spend or delete are marked destructive. The skills and agent rules tell the assistant to confirm first.
- **Passwords stay out of chat.** OAuth providers use consent links; bulk work uses stored credential IDs.
- **MCP does not bypass billing, cooldowns or MSP approval.**

## Status of these examples

The clients, skills and dashboard were exercised against the [mock server](mock-server/) (JSON and event-stream responses), not against the live endpoint. Response shapes in the mock are illustrative; the triage and dashboard code reads fields defensively. Run `doctor` against your sandbox first and tell us what differs.

## License

[MIT](LICENSE)

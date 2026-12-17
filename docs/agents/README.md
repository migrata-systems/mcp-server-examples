# Migrata MCP server for every AI agent

One hosted MCP server (`https://api.migrata.systems/mcp`, sandbox `https://test.api.migrata.systems/mcp`) for email, file, calendar and contact migrations, with step-by-step setup for each agent below. Auth is an API key as `X-Api-Key` or `Authorization: Bearer`.

## Coding agents (full tooling: skills, rules, scripts)
| Agent | Guide | Skills / rules install |
|---|---|---|
| Claude Code | [claude-code](claude-code.md) | `install-agent-files claude` |
| OpenAI Codex | [openai-codex](openai-codex.md) | `install-agent-files codex` |
| Grok Build | [grok-build](grok-build.md) | `install-agent-files grok` |
| Cline | [cline](cline.md) | `install-agent-files cline` |
| OpenHands | [openhands](openhands.md) | `install-agent-files codex` (AGENTS.md) |
| Devin | [devin](devin.md) | Knowledge + skills (paste) |
| Hermes Agent | [hermes](hermes.md) | `install-agent-files hermes` |
| OpenClaw | [openclaw](openclaw.md) | `install-agent-files openclaw` |
| Cursor, VS Code Copilot, Windsurf, Gemini CLI | [`clients/`](../../clients/README.md) | `install-agent-files cursor / copilot / windsurf / gemini` |

## Assistants and always-on agents (connect + paste instructions)
| Agent | Guide |
|---|---|
| Manus | [manus](manus.md) |
| Perplexity Computer | [perplexity-computer](perplexity-computer.md) |
| Grok Bot (Grok) | [grok-bot](grok-bot.md) |
| Gemini (web, Enterprise, Agent) | [gemini-agent](gemini-agent.md) |
| Meta Muse | [meta-muse](meta-muse.md) |
| Claude Duet | [claude-duet](claude-duet.md) |
| ChatGPT Dots and ChatGPT agents | [chatgpt-dots](chatgpt-dots.md) |

`install-agent-files` is `node scripts/install-agent-files.mjs <agent> <target-dir>`.

## What works everywhere
Any client that can reach a remote MCP server over Streamable HTTP **and send a custom header or bearer token** works. A few chat products offer only OAuth or no authentication for custom connectors; they cannot connect to an API-key server. Their guides say so where I found it.

*Product names, menus and plans change quickly. These guides were written from vendor documentation and third-party write-ups available at the time, and each states what is uncertain. If a step has moved, the URL and header are all you need.*

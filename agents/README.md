# Instructions for AI agents

The MCP server gives an agent the tools. These files teach it **how to use them safely**: read first, confirm before spending, never take passwords in chat, which tool to use for which job.

There are two layers:

| Layer | What | For |
|---|---|---|
| [`../skills`](../skills/) | Seven task skills (triage, bulk runbook, pre-flight, OAuth migration, webhooks, licenses and forwarding, custom OAuth apps). Loaded on demand. | Claude Code and any client that supports the [Agent Skills](https://agentskills.io) format |
| `agents/` (this folder) | One always-available briefing, in each agent's own format | Everything else |

## Install

| Agent | Copy | To |
|---|---|---|
| Claude Code (skills) | [`skills/*`](../skills/) | `.claude/skills/` (project) or `~/.claude/skills/` (all projects) |
| Claude Code (briefing) | [`CLAUDE.md`](CLAUDE.md) | append to your project's `CLAUDE.md` |
| Cursor | [`cursor/migrata-mcp.mdc`](cursor/migrata-mcp.mdc) | `.cursor/rules/` |
| GitHub Copilot | [`copilot/copilot-instructions.md`](copilot/copilot-instructions.md) | `.github/copilot-instructions.md` |
| Windsurf | [`windsurf/migrata-mcp.md`](windsurf/migrata-mcp.md) | `.windsurf/rules/` |
| Gemini CLI | [`GEMINI.md`](GEMINI.md) | project root (or `~/.gemini/GEMINI.md`) |
| Codex, Amp, Aider, Zed, others | [`AGENTS.md`](AGENTS.md) | project root |

Or run `node ../scripts/install-agent-files.mjs <agent> <target-project>` (agents: claude, cursor, copilot, windsurf, gemini, codex, grok, cline, hermes, openclaw). Setup guides for 15 more agents and assistants are in [`../docs/agents`](../docs/agents/README.md), and [`short.md`](short.md) is a compact version to paste into chat products with limited instruction space.

The files are generated from [`core.md`](core.md). Edit that, then run `node scripts/build-agent-files.mjs`.

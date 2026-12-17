# Migrata Systems MCP server: examples

Examples for the **Migrata Systems MCP server**, which lets AI assistants and agents run **email, file, calendar and contact migrations** through the [Model Context Protocol](https://modelcontextprotocol.io). It works with Claude, ChatGPT, Cursor, VS Code, Antigravity and your own agents.

It is a remote server: nothing to install locally. It uses stateless Streamable HTTP and sits on the same `/v1` API, scopes, pricing, rate limits and audit log as the [Public API](https://migrata.systems/api-reference). For plain REST examples, see [`api-usage-examples`](https://github.com/migrata-systems/api-usage-examples).

| | URL |
|---|---|
| Production | `https://api.migrata.systems/mcp` |
| Test / sandbox | `https://test.api.migrata.systems/mcp` |

## What it offers

- **44 tools** across email, files, calendars, contacts, bulk migrations, JustForwarding, MSP pools, custom OAuth apps and signed webhooks.
- **3 documentation resources** your agent can read instead of guessing payloads: `migrata://docs/providers`, `migrata://docs/statuses` and `migrata://docs/webhooks`.
- **Providers:** Gmail, Microsoft 365 / Outlook and IMAP; Google Drive, OneDrive, SharePoint, Dropbox, Box, Zoho, pCloud, Amazon S3 (and S3-compatible), FTP/FTPS and WebDAV; Google Workspace, Microsoft 365, Zoho, CalDAV and CardDAV. The authoritative list is `migrata://docs/providers`.

## Authentication and scopes

Send your Migrata API key as `X-Api-Key: <key>` or `Authorization: Bearer <key>`. Your key's scopes are enforced at the protocol level:

| Scope | Allows |
|---|---|
| `migrations:read` | Read-only monitoring |
| `credentials:validate` | Validating source and destination credentials |
| `migrations:create` | Creating and managing migrations |

A read-only key cannot see mutating tools in `tools/list`. Destructive and billable tools, such as `start_bulk_migration`, `delete_bulk_migration` and `resume_msp_forwarding`, are tagged so clients ask for confirmation. Every request is recorded in your API audit log. MCP does not bypass billing, cooldowns or MSP approval.

**Passwords stay out of the chat.** For OAuth providers the server returns consent links (`sourceAuthorizationUrl`, `destinationAuthorizationUrl`) for the account owner to open. Bulk migrations reference stored `credentialId`s rather than raw secrets.

## Connect a client

| Client | Folder |
|---|---|
| Claude Code | [`clients/claude-code`](clients/claude-code/) |
| Cursor | [`clients/cursor`](clients/cursor/) |
| VS Code | [`clients/vscode`](clients/vscode/) |
| Custom agent (Node.js, MCP SDK) | [`clients/custom-agent`](clients/custom-agent/) |

Then try the prompts in [`prompts/`](prompts/). Always start on the **test endpoint** with a test API key.

## For MSPs

Approved MSP API keys unlock extra tools: listing clients and projects, checking prepaid Mail / File / Forwarding license pools, triaging and retrying failed bulk rows, managing custom OAuth apps and resuming paused JustForwarding pairs.

## License

[MIT](LICENSE)

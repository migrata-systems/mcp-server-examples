# Troubleshooting

Run `node examples/node/doctor.mjs` first. It catches most of these.

| Symptom | Cause | Fix |
|---|---|---|
| `401 unauthorized` | Missing, disabled or wrong key. Test keys on the production URL (or the reverse). | Check the key and the URL match |
| A tool you expect is missing from `tools/list` | The key lacks the scope (or is not an MSP key for MSP tools) | Use a key with the scope. Visibility follows scope by design |
| `403 forbidden` on a call | Scope missing, or an MSP tool with a non-MSP key | As above; MSP access needs approval |
| `402 insufficient_licenses` / `insufficient_credits` | MSP pool too small to start or resume | `get_msp_license_pool`, then `create_msp_license_checkout` |
| `409 free_migration_cooldown` | Free allowance used recently | Wait, or use a paid route |
| `409 already_started` | Bulk migration already running | Read its status instead |
| `409 credential_in_use` | Credential attached to a migration | Detach first |
| `409 project_audit_locked` | MSP project locked for audit | Cannot be deleted; report it |
| `429 rate_limited` | 60 requests/minute per key (10/minute for validation) | Wait `Retry-After`. Use list calls, not per-row calls. The examples here retry for you |
| Job sits in `awaiting_authorization` | A consent link was not opened | Resend `sourceAuthorizationUrl` and `destinationAuthorizationUrl` to the account owners |
| Client says "no tools" or hangs | Wrong URL, a proxy buffering the stream, or a client that cannot send custom headers | `curl` the endpoint (see `examples/shell/mcp.sh tools`). Behind your own Nginx, disable proxy buffering for `/mcp` |
| Windows client cannot start `npx mcp-remote` | Node.js not on `PATH` | Install Node.js, restart the client |

Errors come back as `isError: true` with `{ code, message, details }`. Quote the `code` when you contact support.

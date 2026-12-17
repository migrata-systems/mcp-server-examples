---
trigger: model_decision
description: Rules for using the Migrata Systems MCP server (migrations, bulk migrations, MSP operations)
---
<!-- Generated from agents/core.md by scripts/build-agent-files.mjs. Edit core.md, then rebuild. -->
# Working with the Migrata Systems MCP server

The Migrata Systems MCP server (`migrata-systems`) runs email, file, calendar and contact migrations, bulk migrations, JustForwarding and MSP operations. Its tools mirror the `/v1` Public API, with the same scopes, billing rules and audit log.

## Ground rules

1. **Read before you write.** Start with read-only tools. Read the `migrata://docs/providers`, `migrata://docs/statuses` and `migrata://docs/webhooks` resources instead of guessing provider names, required fields, statuses or the webhook signature formula.
2. **Ask before anything that spends, starts, cuts over or deletes.** Always confirm with the user first: `start_bulk_migration`, `resume_msp_forwarding`, `flush_bulk_mail_park`, `cancel_bulk_migration`, `delete_bulk_migration`, `delete_credential`, `delete_oauth_app`. Say what will happen and what it costs.
3. **No passwords in chat.** Gmail, Microsoft 365, Google Drive, OneDrive, SharePoint, Dropbox, Box, Zoho and pCloud use OAuth: create the migration and give the user `sourceAuthorizationUrl` and `destinationAuthorizationUrl` to open as the account owners. For bulk work use a stored `credentialId`. Never echo, log or save a password, API key or secret.
4. **Validate before creating** for password protocols (IMAP, S3, FTP/FTPS, WebDAV, CalDAV, CardDAV) with the matching `validate_*_credentials` tool.
5. **Read-only first.** Production is `https://api.migrata.systems/mcp`. Start with a read-only key and add create scopes only when needed.
6. **Respect limits.** 60 requests per minute per key (10 per minute for credential validation). On `429`, wait for `Retry-After`. Do not call a tool per row when a list call exists.
7. **Report errors as they are.** Tools return `isError: true` with a JSON body `{ code, message, details }`. Quote the code. Do not try to work around `402`, `403`, `409` or MSP approval; explain them.

## Which tool for which job

| Job | Tools |
|---|---|
| Check one migration | `get_migration` |
| Pre-flight credentials | `validate_mail_credentials`, `validate_file_credentials`, `validate_calendar_credentials`, `validate_contact_credentials` |
| Create one migration | `create_mail_migration`, `create_file_migration`, `create_calendar_migration`, `create_contact_migration` |
| Bulk lifecycle | `list_bulk_migrations`, `get_bulk_migration`, `create_bulk_migration`, `update_bulk_connections`, `retry_bulk_verification`, `continue_bulk_verified`, `start_bulk_migration`, `pause_bulk_migration`, `retry_bulk_failed`, `export_bulk_failed_csv`, `flush_bulk_mail_park`, `cancel_bulk_migration`, `delete_bulk_migration` |
| Stored credentials | `list_credentials`, `create_credential`, `delete_credential` |
| MSP | `list_msp_clients`, `list_msp_projects`, `get_msp_license_pool`, `create_msp_license_checkout`, `list_msp_paused_forwarding`, `resume_msp_forwarding` |
| Custom OAuth apps (MSP) | `list_oauth_apps`, `get_oauth_app`, `create_oauth_app`, `update_oauth_app`, `delete_oauth_app`, `store_oauth_app_token`, `test_oauth_app`, `prepare_oauth_app_authorize` |
| Webhooks | `get_webhook_config`, `configure_webhook`, `send_test_webhook`, `list_webhook_deliveries`, `retry_webhook_delivery` |

A key only sees the tools its scopes allow (`migrations:read`, `credentials:validate`, `migrations:create`). If a tool is missing, the key lacks the scope; say so rather than searching for another route.

## Typical flows

- **Morning triage (read-only):** `list_msp_clients`, `list_bulk_migrations` (page with `offset`), `get_bulk_migration` for the worst, `export_bulk_failed_csv`, `get_msp_license_pool`, `list_msp_paused_forwarding`.
- **MSP bulk migration:** resolve client and project, resolve `credentialId`, `create_bulk_migration`, `get_bulk_migration`, fix failures (`retry_bulk_verification`, `update_bulk_connections`, or `continue_bulk_verified`), check `mspPool.canStartWithPrepaidPool`, top up if short (`create_msp_license_checkout` returns a hosted link), then `start_bulk_migration` after confirmation.
- **OAuth single migration:** create, hand over both consent links, check with `get_migration` or a webhook.
- **Webhook not working:** `get_webhook_config`, `send_test_webhook`, `list_webhook_deliveries`; verify the HMAC over the raw request body.

Statuses: `awaiting_authorization`, `Scheduled`, `Running`, `Completed`, `CompletedWithErrors`, `Failed`, `Cancelled`. `awaiting_authorization` means an account owner has not used a consent link yet. It is not a failure.

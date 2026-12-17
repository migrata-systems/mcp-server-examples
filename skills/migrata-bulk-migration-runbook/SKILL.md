---
name: migrata-bulk-migration-runbook
description: Run an MSP bulk migration end to end on Migrata Systems (mail, files or JustForwarding): create, verify, fix failures, check license pool, start, retry, cut over Mail-Park domains. Use when the user wants to create, start, pause, retry, cancel or finish a bulk migration.
---

# Bulk migration runbook

Starting a bulk migration spends prepaid MSP licenses. Confirm with the user before every step marked **confirm**.

## 1. Resolve the context
`list_msp_clients`, `list_msp_projects` for `clientOrganizationId` and `projectId`. `list_credentials` for the shared admin `credentialId` (secrets are never returned). If none exists, `create_credential` only after the user supplies the details outside the chat history where possible. Prefer a stored `credentialId` over raw passwords.

Read `migrata://docs/providers` for the required fields of the provider pair. Do not guess field names.

## 2. Create and verify
`create_bulk_migration` queues verification for every row. Then `get_bulk_migration` until verification settles. Note verified vs failed rows.

## 3. Handle failed verification
- `export_bulk_failed_csv` and group by cause (bad password, wrong host, missing licence, mailbox not found).
- Fix connection-wide problems with `update_bulk_connections`. Fix single rows with `retry_bulk_verification`.
- If the client accepts leaving some accounts behind: `continue_bulk_verified` (**confirm**), which quotes verified accounts only.

## 4. Check money before starting
`get_bulk_migration` shows `mspPool.canStartWithPrepaidPool`. If false, `get_msp_license_pool`, tell the user the shortfall, and offer `create_msp_license_checkout` for a hosted top-up link. A `402 insufficient_licenses` error means the same thing.

## 5. Start (**confirm**)
State the number of accounts and what will be debited, then `start_bulk_migration`. This tool is annotated destructive. A `409 already_started` means someone already did it: read the status, do not retry.

## 6. After the start
- `get_bulk_migration` for progress. Failed copy rows: `retry_bulk_failed`.
- `pause_bulk_migration` to pause everything active.
- Mail-Park domains: only when every mailbox is ready, `flush_bulk_mail_park` for the domain (**confirm**, it performs the cutover).

## Never without an explicit request
`cancel_bulk_migration` and `delete_bulk_migration` (**confirm**, and say it cannot be undone). `delete_bulk_migration` returns `409 project_audit_locked` for MSP projects under audit: report it, do not look for a workaround.

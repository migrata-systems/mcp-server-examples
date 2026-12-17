---
name: migrata-msp-morning-triage
description: Daily status review of an MSP's Migrata Systems migrations. Use when the user asks for a morning check, status report, "what needs attention", stuck or failed migrations, or a client status update, and the Migrata MCP server is connected.
---

# MSP morning triage

Read-only. Needs only `migrations:read`. Do not call any tool that changes state in this skill.

## Steps

1. `list_msp_clients` to map `clientOrganizationId` to names.
2. `list_bulk_migrations` with `limit: 100`, paging with `offset` until a page returns fewer than 100 rows. Use the `status`, `product` and `clientOrganizationId` filters when the user names a client or product.
3. Keep the ones that need attention: `Failed`, `CompletedWithErrors`, `awaiting_authorization`, `Cancelled`, or any with failed rows.
4. For each of the worst three, `get_bulk_migration` and read the per-row statuses and `mspPool.canStartWithPrepaidPool`.
5. If the user wants details on failures: `export_bulk_failed_csv`, then group the errors by reason. Report counts, not a wall of rows.
6. `get_msp_license_pool` and `list_msp_paused_forwarding`. Flag pairs close to scheduled deletion.

## Report

Lead with what needs a human today, per client. Then counts by status, then the license pool. End with the next action for each problem, phrased as a suggestion ("retry the 4 failed rows in blk_9f2a?"). Do not run the fix without being asked.

## Rules

- Statuses are `awaiting_authorization`, `Scheduled`, `Running`, `Completed`, `CompletedWithErrors`, `Failed`, `Cancelled`. Read `migrata://docs/statuses` if unsure.
- `awaiting_authorization` is not a failure: an account owner has not clicked a consent link yet.
- The API allows 60 requests per minute. Do not fan out one call per row.
- Never invent numbers. If a tool errors, say which one and show the error code.

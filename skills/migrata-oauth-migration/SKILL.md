---
name: migrata-oauth-migration
description: Create a Migrata Systems single migration for an OAuth provider (Gmail, Microsoft 365, Google Drive, OneDrive, SharePoint, Dropbox, Box, Zoho, pCloud, Google/Microsoft calendars and contacts) and hand back the consent links. Use when the user wants to migrate between those providers without sharing passwords.
---

# OAuth migration, no passwords in the chat

1. Read `migrata://docs/providers` for provider names and required fields.
2. Create the job: `create_mail_migration`, `create_file_migration`, `create_calendar_migration` or `create_contact_migration`, with `source: { provider, username }` and `destination: { provider, username }`. Optional: `startAt`, `returnUrl`, folder or date filters for mail, custom OAuth app IDs for MSP white-label consent.
3. The job is created as `awaiting_authorization`. The result contains `id`, `sourceAuthorizationUrl` and `destinationAuthorizationUrl`.
4. Give the two links to the user, labelled source and destination, and say each must be opened **by the owner of that account**. The links carry no API key and are safe to send.
5. After they authorize, the job moves `Scheduled`, `Running`, `Completed` by itself. Check with `get_migration` when asked, and prefer a webhook (`migrata-webhook-debugging`) over repeated polling.

## Common outcomes
- Stays `awaiting_authorization`: one or both links not yet used. Resend them.
- `409 free_migration_cooldown`: the free allowance was used recently. Report it as is.
- `402`: needs licenses (MSP) or payment. Do not try to work around it.

Creating a job is a billable action in some plans. Confirm the details (accounts, providers) with the user before calling a `create_*` tool.

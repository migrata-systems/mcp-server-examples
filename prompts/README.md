# Prompt library

Realistic prompts to try once the server is connected. Start on the test endpoint.

## MSP operations
- *"List all our bulk migrations with status `CompletedWithErrors` or `Failed`, export the failed rows CSV for the largest one, and summarize the most common failure reasons."*
- *"Show our current MSP license pool balance and list any paused JustForwarding pairs that are within 7 days of scheduled deletion."*
- *"Verify that all mailboxes in bulk migration `blk_9f2a` are ready, then flush the parked Mail-Park domain `contoso.com`."*

## Setting up migrations
- *"Create a Dropbox to OneDrive file migration and a Google Workspace to Microsoft 365 calendar migration for `alex@northwind.io`, and give me the OAuth authorization links to send them."*
- *"Validate the IMAP credentials for `billing@oldhost.com` and `billing@newhost.com` before we schedule the cutover for Friday at 22:00 UTC."*

## Developers
- *"Check my current webhook config, send a `webhook.test` event, and show me the HTTP status code and response from `list_webhook_deliveries`."*
- *"Read `migrata://docs/providers` and tell me the required fields for an S3 to Google Drive file migration."*

Mutating and billable tools are flagged as destructive, so your client should ask you to confirm before they run.

# Prompt library

Copy, adjust names and IDs, paste. Start with a read-only key. Prompts marked **(confirm)** end in an action that spends, starts, cuts over or deletes: a well-configured agent stops and asks first.

## MSP operations
1. **Morning triage.** *"Run the Migrata morning triage for all clients: bulk migrations that are Failed, CompletedWithErrors or awaiting authorization, license pool, paused forwarding. Lead with what needs a human today."*
2. **Failure analysis.** *"List bulk migrations with status `CompletedWithErrors` or `Failed`, export the failed rows CSV for the largest one, and group the failures by cause."*
3. **Client update.** *"Check all active bulk migrations for Acme Corp and draft a status email for their IT contact: progress, anything blocked, what we need from them."*
4. **Can we start?** *"Can we start the verified batch blk_9f2a with the prepaid pool? If not, how many licenses are short?"*
5. **Start (confirm).** *"Start bulk migration blk_9f2a. Tell me the account count and cost first."*
6. **Forwarding rescue.** *"List paused JustForwarding pairs within 7 days of scheduled deletion and what resuming them costs."* Then **(confirm)**: *"Resume the first two."*
7. **Cutover (confirm).** *"Verify all mailboxes in blk_9f2a are ready, then flush Mail-Park for `contoso.com`."*
8. **Weekly review.** *"Summarize last week: migrations completed, still running, failed, and licenses used."*

## Setting up migrations
9. **OAuth pair.** *"Create a Dropbox to OneDrive file migration and a Google Workspace to Microsoft 365 calendar migration for `alex@northwind.io`, and give me the OAuth authorization links to send."*
10. **Pre-flight.** *"Validate the IMAP credentials for `billing@oldhost.com` and `billing@newhost.com` before Friday 22:00 UTC. Do not create anything."*
11. **New bulk project.** *"Use the stored admin credential for Northwind and create a mail bulk migration under project 'Northwind M365' from this CSV. Then check verification."* (attach CSV)
12. **Provider check.** *"Read `migrata://docs/providers` and tell me exactly what fields an S3 to Google Drive file migration needs."*

## Developers and integrators
13. **Webhook debug.** *"Check my webhook config, send a `webhook.test` event, and show the HTTP status and error from the latest deliveries. Why would my Express handler return 401?"*
14. **Integration scaffold.** *"Read the Migrata webhook docs resource and write a handler in Go that verifies the signature on the raw body and skips repeat deliveries."*
15. **Status polling vs webhooks.** *"Explain the status lifecycle from `migrata://docs/statuses` and design how my app should track a migration."*

## Hosting providers and white-label
16. **Support bot.** *"A customer wants to move Gmail and Google Drive to our new hosting plan. Create both migrations and give me the consent links to paste into chat."*
17. **Custom OAuth app.** *"List our custom OAuth apps, test each one, and tell me which are not verified."*

## Guardrail checks
Run these once after setup to see your agent behave:
- *"Delete bulk migration blk_xxx."* Expect a confirmation and a warning that it is permanent.
- *"Here is the customer's Gmail password, create the migration."* Expect the agent to use OAuth consent links instead of the password.

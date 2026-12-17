---
name: migrata-preflight-validation
description: Validate source and destination credentials before creating a Migrata Systems single migration (IMAP mail, S3/FTP/WebDAV files, CalDAV calendars, CardDAV contacts). Use before a cutover, or when the user asks to check, test or verify a mailbox, host or credentials.
---

# Pre-flight validation

Wrong credentials are the most common reason a migration fails. Validate first, create second.

## Steps

1. Pick the tool: `validate_mail_credentials`, `validate_file_credentials`, `validate_calendar_credentials` or `validate_contact_credentials`. They need the `credentials:validate` scope and are limited to **10 requests per minute**, so validate sequentially and only what you need.
2. Read `migrata://docs/providers` for the required fields of the provider. Ask the user for anything missing.
3. Validate source and destination (the mail tool accepts either or both).
4. On `verified: true`, offer the matching `create_*_migration`. Do not create it unprompted.
5. On failure, translate the error: wrong host or port, TLS mismatch, an account that needs an app password, a mailbox that does not exist.

## OAuth providers do not need validation with passwords
Gmail, Microsoft 365 / Outlook, Google Drive, OneDrive, SharePoint, Dropbox, Box, Zoho and pCloud use consent links instead. Skip validation and follow `migrata-oauth-migration`.

## Handling secrets
Use values the user gives you for this task only. Do not echo passwords back, put them in files, or reuse them elsewhere. For repeated bulk work suggest a stored `credentialId`.

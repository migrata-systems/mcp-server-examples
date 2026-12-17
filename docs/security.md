# Security checklist for MSPs

1. **Two keys, not one.** A `migrations:read` key for everything that only looks; a create-capable key only for people and agents who may start jobs or spend credits. A read-only key cannot even see mutating tools.
2. **Read-only first.** Every example here defaults to `https://api.migrata.systems/mcp`, so start with a `migrations:read` key and add create scopes on purpose.
3. **Keep confirmations on.** Never auto-approve `start_bulk_migration`, `resume_msp_forwarding`, `flush_bulk_mail_park`, `cancel_bulk_migration`, `delete_bulk_migration`, `delete_credential`, `delete_oauth_app`.
4. **Keys out of files.** Use environment variables, an input prompt (VS Code) or a secret store. `.env` is git-ignored here. If a key reaches a repository or a chat, rotate it in the dashboard.
5. **No passwords in prompts.** OAuth providers use consent links the account owner opens. Bulk work uses stored `credentialId`s. For IMAP and similar, prefer app passwords, and give them to the validation tool only.
6. **Browser tools never hold the key.** The [MSP Console](../ui/msp-console/) keeps it server-side and is read-only. Do not expose it publicly: it has no sign-in.
7. **Audit.** Every `/mcp` request is in your API audit log (key ID, user ID, IP, status, time). Review it after any agent experiment.
8. **Billing and approval are not bypassed.** MCP enforces the same pools, cooldowns and MSP approval as `/v1`.
9. **Treat tool output as data.** An email subject or a mailbox name can contain text that looks like instructions. An agent should not act on it.

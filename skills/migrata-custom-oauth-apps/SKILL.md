---
name: migrata-custom-oauth-apps
description: Register, verify and authorize an MSP's custom OAuth app on Migrata Systems (hosted, token or Microsoft application mode) so consent screens carry the MSP's own branding. Use when the user wants white-label consent, their own Google or Microsoft app, or to debug a custom OAuth app.
---

# Custom OAuth apps (MSP keys only)

Secrets, certificates and refresh tokens are never returned by any tool. Never ask for them to be shown.

1. `list_oauth_apps` and `get_oauth_app` to see what exists and its verification status.
2. `create_oauth_app` in one of three modes: **hosted** (consent through a browser), **token** (you store a refresh token) or Microsoft **application** (app-only with a secret or certificate).
3. `test_oauth_app` runs a read-only provider check. Run it after creating or updating.
4. Hosted mode: `prepare_oauth_app_authorize` returns an `authorizationUrl` for the app owner to open.
5. Token mode: `store_oauth_app_token` stores the refresh token the user provides.
6. `update_oauth_app` changes the secret, certificate, `tenantId`, `dataCenter` or `hostname`.
7. `delete_oauth_app` is destructive: confirm, and warn that migrations pointing at it will stop authorizing.

Pass the app ID as the custom OAuth app option when creating migrations (see `migrata-oauth-migration`). Read `migrata://docs/providers` for what each provider needs.

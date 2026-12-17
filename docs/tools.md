# Tool reference (44 tools)

Scopes: **R** = `migrations:read`, **V** = `credentials:validate`, **C** = `migrations:create`. Hints: **ro** read-only, **idem** idempotent, **open** touches external systems, **DESTRUCTIVE** clients should confirm. MSP = needs an approved MSP key.

## Single migrations
| Tool | Scope | Hints | What it does |
|---|---|---|---|
| `get_migration` | R | ro, idem | Status, counters, error, pending consent links |
| `validate_mail_credentials` | V | ro, idem, open | IMAP login and autoconfig check, source and/or destination |
| `create_mail_migration` | C | open | One mailbox: IMAP, or `gmail` / `outlook` OAuth |
| `validate_file_credentials` | V | ro, idem, open | S3, FTP/FTPS, WebDAV, OAuth config |
| `create_file_migration` | C | open | `googledrive`, `onedrive`, `sharepoint`, `dropbox`, `box`, `zoho`, `pcloud`, `s3`/`awss3`, `ftp`/`ftps`, `webdav` |
| `validate_calendar_credentials` | V | ro, idem, open | CalDAV, Google Workspace, Microsoft 365, Zoho |
| `create_calendar_migration` | C | open | `google workspace`, `microsoft 365`, `zoho`, `caldav` |
| `validate_contact_credentials` | V | ro, idem, open | CardDAV, Google Workspace, Microsoft 365, Zoho |
| `create_contact_migration` | C | open | `google workspace`, `microsoft 365`, `zoho`, `carddav` |

## Bulk migrations
| Tool | Scope | Hints | What it does |
|---|---|---|---|
| `list_bulk_migrations` | R | ro, idem | Filters: `product`, `status`, `projectId`, `clientOrganizationId`, `limit`, `offset` |
| `get_bulk_migration` | R | ro, idem | Status, quotation, MSP pool summary, per-row statuses |
| `create_bulk_migration` | C | open | From JSON rows; per-row credentials or shared admin `credentialId` |
| `update_bulk_connections` | C | idem, open | Update shared connection JSON, optionally re-queue failed rows |
| `retry_bulk_verification` | C | open | Patch failed verification rows and re-queue |
| `start_bulk_migration` | C | **DESTRUCTIVE**, open | Start a verified batch; debits the MSP pool, or returns `checkoutUrl` |
| `continue_bulk_verified` | C | | Skip unverified rows, quote verified ones |
| `pause_bulk_migration` | C | idem | Pause active and pending jobs |
| `retry_bulk_failed` | C | open | Re-queue failed copy rows |
| `export_bulk_failed_csv` | R | ro, idem | CSV of failed verification or copy rows |
| `flush_bulk_mail_park` | C | **DESTRUCTIVE**, open | Domain-level Mail-Park cutover |
| `cancel_bulk_migration` | C | **DESTRUCTIVE**, idem | Cancel across Mail, Files, Mail-Park, JustForwarding |
| `delete_bulk_migration` | C | **DESTRUCTIVE**, idem | Permanent; `409` if locked for MSP project audit |

## Reusable credentials
| Tool | Scope | Hints | What it does |
|---|---|---|---|
| `list_credentials` | R | ro, idem | Secrets are never returned |
| `create_credential` | C | open | Create and probe an admin or storage credential |
| `delete_credential` | C | **DESTRUCTIVE**, idem | `409` if in use |

## MSP (approved MSP key)
| Tool | Scope | Hints | What it does |
|---|---|---|---|
| `list_msp_clients` | R | ro, idem | Active client organizations |
| `list_msp_projects` | R | ro, idem | Optionally by `clientOrganizationId` |
| `get_msp_license_pool` | R | ro, idem | Mail, File GB and Forwarding credits, discount, unit prices |
| `create_msp_license_checkout` | C | open | Hosted checkout URL to top up |
| `list_msp_paused_forwarding` | R | ro, idem | Paused pairs, days to deletion, credits |
| `resume_msp_forwarding` | C | **DESTRUCTIVE**, open | Spends prepaid credits, immediate catch-up |

## Custom OAuth apps (approved MSP key)
| Tool | Scope | Hints | What it does |
|---|---|---|---|
| `list_oauth_apps` / `get_oauth_app` | R | ro, idem | List, inspect, verification status |
| `create_oauth_app` | C | | `hosted`, `token` or Microsoft `application` mode |
| `update_oauth_app` | C | idem | Secret, certificate, `tenantId`, `dataCenter`, `hostname` |
| `delete_oauth_app` | C | **DESTRUCTIVE**, idem | |
| `store_oauth_app_token` | C | idem | Refresh token for `token` mode |
| `test_oauth_app` | C | ro, idem, open | Read-only provider verification |
| `prepare_oauth_app_authorize` | C | | Browser `authorizationUrl` for hosted mode |

## Webhooks
| Tool | Scope | Hints | What it does |
|---|---|---|---|
| `get_webhook_config` | R | ro, idem | URL, and whether a signing secret is set |
| `configure_webhook` | C | idem | Set, update or clear `clientWebhookUrl`, `clientWebhookApiKey` |
| `send_test_webhook` | C | open | Signed `webhook.test` |
| `list_webhook_deliveries` | R | ro, idem | Attempts, HTTP codes, errors |
| `retry_webhook_delivery` | C | open | By `deliveryId` |

## Resources
`migrata://docs/providers`, `migrata://docs/statuses`, `migrata://docs/webhooks`.

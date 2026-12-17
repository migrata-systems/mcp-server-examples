---
name: migrata-webhook-debugging
description: Set up and debug Migrata Systems signed webhooks: configure the URL, send a test event, inspect deliveries, find why a handler returns 401 or 5xx, and retry. Use when the user's integration is not receiving or accepting Migrata webhooks.
---

# Webhook debugging

1. `get_webhook_config` shows the URL and whether a signing secret is set.
2. `configure_webhook` sets or clears `clientWebhookUrl` and optional `clientWebhookApiKey`. Confirm before changing a production URL.
3. `send_test_webhook` sends a signed `webhook.test` event.
4. `list_webhook_deliveries` shows recent attempts with HTTP status and error. This is where the answer is.
5. `retry_webhook_delivery` with a `deliveryId` re-queues one delivery after the handler is fixed.

Read `migrata://docs/webhooks` for event types, the `X-MailMigrata-*` headers and the exact HMAC-SHA256 formula. Do not rely on memory for the formula.

## Reading the symptoms
| Delivery shows | Usual cause |
|---|---|
| 401 / 403 from the handler | Signature check fails: wrong secret, body parsed and re-serialized before hashing (verify the **raw** body), or clock skew against the timestamp header |
| 404 / connection refused | Wrong URL, or a local server not reachable from the internet (use a tunnel for local development) |
| 5xx / timeout | Handler crashed or is too slow. Answer 2xx quickly and process asynchronously |
| 2xx but nothing happens | The handler acknowledges but drops the event. Deduplicate by delivery or event ID, not by dropping |

Server-side handlers that verify signatures and skip repeat deliveries are in the `api-usage-examples` repository.

---
name: migrata-msp-licenses-and-forwarding
description: Inspect MSP prepaid license pools, top them up, and recover paused JustForwarding pairs on Migrata Systems. Use when the user asks about license balance, credits, whether a batch can start, paused forwarding, or scheduled deletion.
---

# Licenses and JustForwarding

## Licenses
- `get_msp_license_pool` returns Mail licenses, File GB licenses, Forwarding monthly and yearly credits, the discount percentage and unit prices.
- To check if a batch can start: `get_bulk_migration` and read `mspPool.canStartWithPrepaidPool`, then compare to the pool.
- To top up: `create_msp_license_checkout` returns a **hosted checkout URL**. Give it to the user. You never pay for anything yourself.

## Paused forwarding
1. `list_msp_paused_forwarding` shows paused pairs, days until scheduled deletion and available credits.
2. Sort by days until deletion. Anything within 7 days goes first.
3. `resume_msp_forwarding` **spends prepaid forwarding credits** and starts an immediate catch-up. State the pairs and the credit cost, get a clear yes, then call it. A `402 insufficient_credits` means top up first.

MCP does not bypass billing, cooldowns or MSP approval. These tools need an approved MSP key; a `403` means the key is not one.

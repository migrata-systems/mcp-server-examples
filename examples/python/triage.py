#!/usr/bin/env python3
"""Read-only MSP morning triage: license pool, paused forwarding, and bulk migrations that need attention.

Needs only a migrations:read MSP key. It never changes anything.
  python triage.py          Markdown report
  python triage.py --json   machine-readable
"""
import json
import sys
from collections import Counter

from migrata_mcp import McpClient, as_list

NEEDS_ATTENTION = {"failed", "completedwitherrors", "awaiting_authorization", "cancelled"}
client = McpClient()


def all_bulk(limit=100, max_pages=10):
    rows = []
    for page in range(max_pages):
        batch = as_list(client.call("list_bulk_migrations", {"limit": limit, "offset": page * limit}))
        rows += batch
        if len(batch) < limit:
            break
    return rows


clients = as_list(client.call("list_msp_clients"))
bulk = all_bulk()
pool = client.call("get_msp_license_pool")
paused = as_list(client.call("list_msp_paused_forwarding"))
names = {c["id"]: c.get("name", c["id"]) for c in clients}
by_status = Counter(b.get("status") for b in bulk)
attention = [b for b in bulk if str(b.get("status", "")).lower() in NEEDS_ATTENTION or (b.get("failed") or 0) > 0]

if "--json" in sys.argv:
    print(json.dumps({"clients": len(clients), "bulkByStatus": by_status, "attention": attention,
                      "licensePool": pool, "pausedForwarding": paused}, indent=2))
    sys.exit(0)

print(f"# MSP triage\n\n{len(clients)} client organizations, {len(bulk)} bulk migrations.\n\n## Bulk migrations by status")
for s, n in by_status.items():
    print(f"- {s}: {n}")
print("\n## Needs attention")
print("" if attention else "Nothing.", end="\n" if not attention else "")
for b in attention:
    who = names.get(b.get("clientOrganizationId"), b.get("clientOrganizationId") or "no client")
    print(f"- {b.get('id')} ({b.get('product', '?')}, {who}): {b.get('status')}" + (f", {b['failed']} failed" if b.get("failed") else ""))
print("\n## License pool\n```json\n" + json.dumps(pool, indent=2) + "\n```\n\n## Paused JustForwarding pairs")
print("" if paused else "None.", end="\n" if not paused else "")
for p in paused:
    days = f" (deleted in {p['daysUntilDeletion']} days)" if p.get("daysUntilDeletion") is not None else ""
    print(f"- {p.get('id')}: {p.get('pair', '')}{days}")
print("\nFor failed rows: python cli.py call export_bulk_failed_csv '{\"id\":\"<bulk id>\"}'")

#!/usr/bin/env python3
"""Checks that your key, endpoint and scopes are ready, and says what to do next."""
import re
import sys

from migrata_mcp import McpClient

client = McpClient()
ok = lambda m: print(f"  [ok]   {m}")      # noqa: E731
warn = lambda m: print(f"  [warn] {m}")    # noqa: E731
print(f"Endpoint: {client.url}")
if re.search(r"//api\.migrata\.systems", client.url):
    print("  Production endpoint: mutating tools will affect real migrations and billing.")

try:
    tools = client.list_tools()
    ok(f"API key accepted, {len(tools)} tools visible")
except Exception as e:  # noqa: BLE001
    print(f"  [fail] {e}\n  Check the key, and that it is a key for this endpoint (test keys only work on the test endpoint).")
    sys.exit(1)

names = {t["name"] for t in tools}
for scope, probe in [("migrations:read", "get_migration"), ("credentials:validate", "validate_mail_credentials"), ("migrations:create", "create_mail_migration")]:
    (ok if probe in names else warn)(f"{scope}: {'granted' if probe in names else 'not granted'}")
if "create_mail_migration" in names:
    warn("This key can create and spend. Give reporting agents a migrations:read-only key.")

try:
    res = client.list_resources()
    ok(f"{len(res)} documentation resources: {', '.join(r['uri'] for r in res)}")
except Exception as e:  # noqa: BLE001
    warn(f"resources/list failed: {e}")

if "list_msp_clients" in names:
    try:
        client.call("list_msp_clients")
        ok("MSP key confirmed (list_msp_clients works)")
    except Exception as e:  # noqa: BLE001
        warn(f"MSP tools are listed but list_msp_clients failed: {e}")
else:
    warn("No MSP tools visible: this is not an approved MSP key, or the key lacks migrations:read.")

if len(tools) == 44:
    ok("All 44 tools visible: this is a full-access MSP key")
print("\nNext: python triage.py  (read-only morning report)")

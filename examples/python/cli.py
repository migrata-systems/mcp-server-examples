#!/usr/bin/env python3
"""Generic command line for the Migrata MCP server.

  python cli.py tools
  python cli.py resources
  python cli.py read migrata://docs/providers
  python cli.py call get_migration '{"id":"mig_abc123"}'
"""
import json
import sys

from migrata_mcp import McpClient


def main(argv):
    if not argv:
        sys.exit(__doc__)
    cmd, rest = argv[0], argv[1:]
    client = McpClient()
    try:
        if cmd == "tools":
            for t in client.list_tools():
                print(f"{t['name']:<32} {(t.get('description') or '').splitlines()[0] if t.get('description') else ''}")
        elif cmd == "resources":
            for r in client.list_resources():
                print(f"{r['uri']:<32} {r['name']}")
        elif cmd == "read" and rest:
            print(client.read_resource(rest[0]))
        elif cmd == "call" and rest:
            out = client.call(rest[0], json.loads(rest[1]) if len(rest) > 1 else {})
            print(out if isinstance(out, str) else json.dumps(out, indent=2))
        else:
            sys.exit(__doc__)
    except Exception as e:  # noqa: BLE001 - CLI: print the message, exit non-zero
        sys.exit(str(e))


if __name__ == "__main__":
    main(sys.argv[1:])

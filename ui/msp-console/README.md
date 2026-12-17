# MSP Console

A small local dashboard for MSP ops leads: overview, bulk migrations (filter, drill in, download failed rows as CSV), clients and projects, webhook deliveries and a migration look-up. No build step, no dependencies, Node 18+.

```bash
export MIGRATA_API_KEY=...        # a migrations:read MSP key is enough
node server.mjs                   # http://127.0.0.1:3000
```

It uses `https://api.migrata.systems/mcp` unless `MIGRATA_MCP_URL` says otherwise.

## Why it is safe to run

- **Read-only by construction.** The server forwards a fixed allowlist of nine read tools. Start, cancel, delete and the rest are refused, whatever the key can do.
- **The key never reaches the browser.** It lives in the Node process.
- **Local only.** It binds to `127.0.0.1` and rejects requests with a foreign `Host` header. Do not put it behind a public proxy; it has no sign-in of its own.

Try it without a key: run `node ../../mock-server/server.mjs`, then `MIGRATA_MCP_URL=http://127.0.0.1:8787/mcp MIGRATA_API_KEY=demo node server.mjs`.

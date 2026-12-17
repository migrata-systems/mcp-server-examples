# Mock server

An offline stand-in for `/mcp` so you can try the examples and the MSP Console without an API key, and test changes to the clients.

```bash
node server.mjs                # JSON responses, http://127.0.0.1:8787/mcp
MOCK_SSE=1 node server.mjs     # same, as text/event-stream
PORT=9000 node server.mjs
```

Key prefixes pick the behaviour: `read-…` sees only `migrations:read` tools, `nonmsp-…` sees no MSP tools, anything else is a full MSP key. It serves 44 tool names and 3 resources, with illustrative data for the read tools; other tools echo their arguments.

**Not the real API.** Response shapes are invented for the demo. Always confirm against the real server (a read-only key is enough) before relying on a field.

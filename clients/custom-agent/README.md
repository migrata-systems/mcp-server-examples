# Custom agent

[`list-tools.mjs`](list-tools.mjs) connects with the official MCP TypeScript SDK over Streamable HTTP and prints the tools your key can see. It defaults to the **test** endpoint; set `MIGRATA_MCP_URL` to use production.

Authentication is either `X-Api-Key: <key>` or `Authorization: Bearer <key>`.

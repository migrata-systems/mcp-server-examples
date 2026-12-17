# Claude Desktop

Claude Desktop's config file starts local programs, so a remote server that needs a header goes through the [`mcp-remote`](https://www.npmjs.com/package/mcp-remote) bridge (needs Node.js).

1. Open **Settings → Developer → Edit Config** and merge [`claude_desktop_config.json`](claude_desktop_config.json) into it.
2. Put your key in `env`. This file is on your machine only; do not commit it.
3. Restart Claude Desktop.

The header is written `X-Api-Key:${MIGRATA_API_KEY}` with no space after the colon on purpose: it keeps the argument intact on Windows. Sandbox URL shown; swap in the production URL when you are ready.

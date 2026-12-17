#!/usr/bin/env node
// MSP Console: a small local, READ-ONLY dashboard over the Migrata MCP server.
//   MIGRATA_API_KEY=... node server.mjs      then open http://127.0.0.1:3000
//
// The API key stays in this process and never reaches the browser. The server listens on
// 127.0.0.1 only and forwards a fixed allowlist of read-only tools. It cannot start, cancel
// or delete anything, whatever the key's scopes are.
import http from "node:http";
import { readFile } from "node:fs/promises";
import { McpClient } from "../../examples/node/mcp.mjs";

const PORT = Number(process.env.PORT ?? 3000);
const READ_ONLY_TOOLS = new Set([
  "list_msp_clients", "list_msp_projects", "get_msp_license_pool", "list_msp_paused_forwarding",
  "list_bulk_migrations", "get_bulk_migration", "export_bulk_failed_csv", "get_migration", "list_webhook_deliveries",
]);
const client = new McpClient();
const page = await readFile(new URL("./index.html", import.meta.url));

const send = (res, code, body, type = "application/json") => res.writeHead(code, { "content-type": type, "cache-control": "no-store" }).end(body);

http.createServer(async (req, res) => {
  // Refuse requests whose Host is not local, which blocks DNS-rebinding from other web pages.
  if (!/^(127\.0\.0\.1|localhost)(:\d+)?$/.test(req.headers.host ?? "")) return send(res, 403, "{}");
  if (req.method === "GET" && req.url === "/") return send(res, 200, page, "text/html; charset=utf-8");
  if (req.method === "GET" && req.url === "/api/info") return send(res, 200, JSON.stringify({ endpoint: client.url }));
  if (req.method === "POST" && req.url === "/api/call") {
    let raw = ""; for await (const c of req) raw += c;
    try {
      const { tool, args } = JSON.parse(raw);
      if (!READ_ONLY_TOOLS.has(tool)) return send(res, 403, JSON.stringify({ error: `${tool} is not available in this read-only console` }));
      return send(res, 200, JSON.stringify({ result: await client.call(tool, args ?? {}) }));
    } catch (e) { return send(res, 502, JSON.stringify({ error: e.message })); }
  }
  send(res, 404, "{}");
}).listen(PORT, "127.0.0.1", () => console.log(`MSP Console on http://127.0.0.1:${PORT}  (endpoint ${client.url})`));

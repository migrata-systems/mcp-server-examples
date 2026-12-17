#!/usr/bin/env node
// Generic command line for the Migrata MCP server.
//   node cli.mjs tools                         list the tools your key can see
//   node cli.mjs resources                     list documentation resources
//   node cli.mjs read migrata://docs/providers read one resource
//   node cli.mjs call get_migration '{"id":"mig_abc123"}'
import { McpClient } from "./mcp.mjs";

const [cmd, a, b] = process.argv.slice(2);
const client = new McpClient();
try {
  if (cmd === "tools") for (const t of await client.listTools()) console.log(t.name.padEnd(32), (t.description ?? "").split("\n")[0]);
  else if (cmd === "resources") for (const r of await client.listResources()) console.log(r.uri.padEnd(32), r.name);
  else if (cmd === "read" && a) console.log(await client.readResource(a));
  else if (cmd === "call" && a) {
    const out = await client.call(a, b ? JSON.parse(b) : {});
    console.log(typeof out === "string" ? out : JSON.stringify(out, null, 2));
  } else {
    console.error("usage: cli.mjs tools | resources | read <uri> | call <tool> [json-args]");
    process.exit(2);
  }
} catch (e) { console.error(e.message); process.exit(1); }

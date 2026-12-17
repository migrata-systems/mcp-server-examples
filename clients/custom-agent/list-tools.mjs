// Lists the tools your API key can see. Node 18+.
//   npm install @modelcontextprotocol/sdk
//   MIGRATA_API_KEY=... node list-tools.mjs
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const url = process.env.MIGRATA_MCP_URL ?? "https://test.api.migrata.systems/mcp";
const apiKey = process.env.MIGRATA_API_KEY;
if (!apiKey) throw new Error("Set MIGRATA_API_KEY");

const transport = new StreamableHTTPClientTransport(new URL(url), {
  requestInit: { headers: { "X-Api-Key": apiKey } },
});
const client = new Client({ name: "migrata-example", version: "1.0.0" });
await client.connect(transport);

const { tools } = await client.listTools();
for (const t of tools) console.log(`${t.name}: ${t.description ?? ""}`);

await client.close();

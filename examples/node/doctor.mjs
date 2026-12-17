#!/usr/bin/env node
// Checks that your key, endpoint and scopes are ready, and says what to do next.
//   MIGRATA_API_KEY=... node doctor.mjs
import { McpClient } from "./mcp.mjs";

const client = new McpClient();
const ok = (m) => console.log(`  [ok]   ${m}`), warn = (m) => console.log(`  [warn] ${m}`), bad = (m) => console.log(`  [fail] ${m}`);
console.log(`Endpoint: ${client.url}`);
if (/\/\/api\.migrata\.systems/.test(client.url)) console.log("  Production endpoint: mutating tools will affect real migrations and billing.");

let tools;
try { tools = await client.listTools(); ok(`API key accepted, ${tools.length} tools visible`); }
catch (e) { bad(e.message); console.log("  Check the key, and that it is a key for this endpoint (test keys only work on the test endpoint)."); process.exit(1); }

const names = new Set(tools.map((t) => t.name));
const scopes = [["migrations:read", "get_migration"], ["credentials:validate", "validate_mail_credentials"], ["migrations:create", "create_mail_migration"]];
for (const [scope, probe] of scopes) (names.has(probe) ? ok : warn)(`${scope}: ${names.has(probe) ? "granted" : "not granted"}`);
if (names.has("create_mail_migration")) warn("This key can create and spend. Give reporting agents a migrations:read-only key.");

try { const r = await client.listResources(); ok(`${r.length} documentation resources: ${r.map((x) => x.uri).join(", ")}`); }
catch (e) { warn(`resources/list failed: ${e.message}`); }

if (names.has("list_msp_clients")) {
  try { const c = await client.call("list_msp_clients"); ok("MSP key confirmed (list_msp_clients works)"); void c; }
  catch (e) { warn(`MSP tools are listed but list_msp_clients failed: ${e.message}`); }
} else warn("No MSP tools visible: this is not an approved MSP key, or the key lacks migrations:read.");

if (tools.length === 44) ok("All 44 tools visible: this is a full-access MSP key");
console.log("\nNext: node triage.mjs  (read-only morning report)");

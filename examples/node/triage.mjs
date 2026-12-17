#!/usr/bin/env node
// Read-only MSP morning triage: license pool, paused forwarding, and bulk migrations that need attention.
// Needs only a migrations:read MSP key. It never changes anything.
//   node triage.mjs          Markdown report
//   node triage.mjs --json   machine-readable
import { McpClient, asArray } from "./mcp.mjs";

const NEEDS_ATTENTION = new Set(["failed", "completedwitherrors", "awaiting_authorization", "cancelled"]);
const norm = (s) => String(s ?? "").toLowerCase();
const client = new McpClient();

async function allBulk() {
  const rows = []; const limit = 100;
  for (let offset = 0, page = 0; page < 10; page++, offset += limit) {
    const batch = asArray(await client.call("list_bulk_migrations", { limit, offset }));
    rows.push(...batch);
    if (batch.length < limit) break;
  }
  return rows;
}

const [clients, bulk, pool, paused] = await Promise.all([
  client.call("list_msp_clients"), allBulk(), client.call("get_msp_license_pool"), client.call("list_msp_paused_forwarding"),
]);
const clientName = new Map(asArray(clients).map((c) => [c.id, c.name ?? c.id]));
const byStatus = {};
for (const b of bulk) byStatus[b.status] = (byStatus[b.status] ?? 0) + 1;
const attention = bulk.filter((b) => NEEDS_ATTENTION.has(norm(b.status)) || Number(b.failed) > 0);
const report = { clients: asArray(clients).length, bulkByStatus: byStatus, attention, licensePool: pool, pausedForwarding: asArray(paused) };

if (process.argv.includes("--json")) { console.log(JSON.stringify(report, null, 2)); process.exit(0); }

console.log(`# MSP triage\n\n${report.clients} client organizations, ${bulk.length} bulk migrations.\n`);
console.log("## Bulk migrations by status");
for (const [s, n] of Object.entries(byStatus)) console.log(`- ${s}: ${n}`);
console.log("\n## Needs attention");
if (!attention.length) console.log("Nothing.");
for (const b of attention) console.log(`- ${b.id} (${b.product ?? "?"}, ${clientName.get(b.clientOrganizationId) ?? b.clientOrganizationId ?? "no client"}): ${b.status}${b.failed ? `, ${b.failed} failed` : ""}`);
console.log("\n## License pool\n```json\n" + JSON.stringify(pool, null, 2) + "\n```");
console.log("\n## Paused JustForwarding pairs");
if (!report.pausedForwarding.length) console.log("None.");
for (const p of report.pausedForwarding) console.log(`- ${p.id}: ${p.pair ?? ""} ${p.daysUntilDeletion != null ? `(deleted in ${p.daysUntilDeletion} days)` : ""}`);
console.log("\nFor failed rows: node cli.mjs call export_bulk_failed_csv '{\"id\":\"<bulk id>\"}'");

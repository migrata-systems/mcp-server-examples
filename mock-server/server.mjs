// Offline mock of the Migrata MCP endpoint, for trying the examples without an API key
// and for testing them. Zero dependencies, Node 18+.
//
//   node mock-server/server.mjs            # http://127.0.0.1:8787/mcp
//   MOCK_SSE=1 node mock-server/server.mjs # answer as text/event-stream instead of JSON
//
// API key "read-anything" behaves like a read-only key (migrations:read);
// "nonmsp-anything" is a full key without MSP tools; any other non-empty key is a full MSP key.
//
// The DATA IS ILLUSTRATIVE. Response shapes are guesses made for demos; the real server's
// shapes are documented by the tools themselves. Nothing here is the real API.
import http from "node:http";

const PORT = Number(process.env.PORT ?? 8787);
const SSE = process.env.MOCK_SSE === "1";

const T = (name, scope, extra = {}) => ({ name, scope, ...extra });
const TOOLS = [
  T("get_migration", "migrations:read"), T("validate_mail_credentials", "credentials:validate"),
  T("create_mail_migration", "migrations:create"), T("validate_file_credentials", "credentials:validate"),
  T("create_file_migration", "migrations:create"), T("validate_calendar_credentials", "credentials:validate"),
  T("create_calendar_migration", "migrations:create"), T("validate_contact_credentials", "credentials:validate"),
  T("create_contact_migration", "migrations:create"),
  T("list_bulk_migrations", "migrations:read"), T("get_bulk_migration", "migrations:read"),
  T("create_bulk_migration", "migrations:create"), T("update_bulk_connections", "migrations:create"),
  T("retry_bulk_verification", "migrations:create"), T("start_bulk_migration", "migrations:create", { destructive: true }),
  T("continue_bulk_verified", "migrations:create"), T("pause_bulk_migration", "migrations:create"),
  T("retry_bulk_failed", "migrations:create"), T("export_bulk_failed_csv", "migrations:read"),
  T("flush_bulk_mail_park", "migrations:create", { destructive: true }),
  T("cancel_bulk_migration", "migrations:create", { destructive: true }),
  T("delete_bulk_migration", "migrations:create", { destructive: true }),
  T("list_credentials", "migrations:read"), T("create_credential", "migrations:create"),
  T("delete_credential", "migrations:create", { destructive: true }),
  T("list_msp_clients", "migrations:read", { msp: true }), T("list_msp_projects", "migrations:read", { msp: true }),
  T("get_msp_license_pool", "migrations:read", { msp: true }), T("create_msp_license_checkout", "migrations:create", { msp: true }),
  T("list_msp_paused_forwarding", "migrations:read", { msp: true }),
  T("resume_msp_forwarding", "migrations:create", { msp: true, destructive: true }),
  T("list_oauth_apps", "migrations:read", { msp: true }), T("get_oauth_app", "migrations:read", { msp: true }),
  T("create_oauth_app", "migrations:create", { msp: true }), T("update_oauth_app", "migrations:create", { msp: true }),
  T("delete_oauth_app", "migrations:create", { msp: true, destructive: true }),
  T("store_oauth_app_token", "migrations:create", { msp: true }), T("test_oauth_app", "migrations:create", { msp: true }),
  T("prepare_oauth_app_authorize", "migrations:create", { msp: true }),
  T("get_webhook_config", "migrations:read"), T("configure_webhook", "migrations:create"),
  T("send_test_webhook", "migrations:create"), T("list_webhook_deliveries", "migrations:read"),
  T("retry_webhook_delivery", "migrations:create"),
];

const RESOURCES = [
  { uri: "migrata://docs/providers", name: "migrata_providers", description: "Supported providers and required fields (mock)" },
  { uri: "migrata://docs/statuses", name: "migrata_statuses", description: "Status lifecycle, scopes and rate limits (mock)" },
  { uri: "migrata://docs/webhooks", name: "migrata_webhooks", description: "Webhook events and signature verification (mock)" },
];

const DATA = {
  list_msp_clients: [{ id: "org_acme", name: "Acme Corp" }, { id: "org_north", name: "Northwind" }],
  list_msp_projects: [{ id: "prj_1", clientOrganizationId: "org_acme", name: "Acme mail move" }],
  get_msp_license_pool: { mailLicenses: 40, fileGbLicenses: 500, forwardingCredits: { monthly: 3, yearly: 1 }, discountPercent: 15 },
  list_msp_paused_forwarding: [{ id: "fwd_1", pair: "info@acme.test -> info@acme.example", daysUntilDeletion: 5 }],
  list_bulk_migrations: [
    { id: "blk_9f2a", product: "mail", status: "CompletedWithErrors", clientOrganizationId: "org_acme", failed: 4, total: 120 },
    { id: "blk_77c1", product: "files", status: "Running", clientOrganizationId: "org_north", failed: 0, total: 30 },
    { id: "blk_11aa", product: "mail", status: "awaiting_authorization", clientOrganizationId: "org_acme", failed: 0, total: 8 },
    { id: "blk_0042", product: "mail", status: "Completed", clientOrganizationId: "org_north", failed: 0, total: 55 },
  ],
  get_bulk_migration: { id: "blk_9f2a", status: "CompletedWithErrors", mspPool: { canStartWithPrepaidPool: true }, rows: [] },
  export_bulk_failed_csv: "row,source,error\n7,a@acme.test,auth_failed\n",
  get_migration: { id: "mig_abc123", status: "awaiting_authorization", sourceAuthorizationUrl: "https://example.test/consent/src", destinationAuthorizationUrl: "https://example.test/consent/dst" },
  list_webhook_deliveries: [{ deliveryId: "dlv_1", httpStatus: 401, error: "signature mismatch" }],
  get_webhook_config: { clientWebhookUrl: "https://example.test/hook", signingSecretSet: true },
};

function allowedTools(key) {
  const read = key.startsWith("read-");
  const nonMsp = key.startsWith("nonmsp-");
  return TOOLS.filter((t) => (!read || t.scope === "migrations:read") && (!nonMsp || !t.msp) || (!nonMsp && !read));
}

function handle(key, msg) {
  const { id, method, params } = msg;
  const ok = (result) => ({ jsonrpc: "2.0", id, result });
  switch (method) {
    case "initialize":
      return ok({ protocolVersion: "2025-03-26", capabilities: { tools: {}, resources: {} }, serverInfo: { name: "migrata-mock", version: "0.0.0" } });
    case "tools/list":
      return ok({ tools: allowedTools(key).map((t) => ({
        name: t.name, description: `(mock) requires ${t.scope}`, inputSchema: { type: "object" },
        annotations: { destructiveHint: !!t.destructive, readOnlyHint: t.scope !== "migrations:create" } })) });
    case "resources/list":
      return ok({ resources: RESOURCES });
    case "resources/read": {
      const r = RESOURCES.find((x) => x.uri === params?.uri);
      if (!r) return { jsonrpc: "2.0", id, error: { code: -32002, message: "Resource not found" } };
      return ok({ contents: [{ uri: r.uri, mimeType: "text/markdown", text: `# ${r.name}\n\n(mock content)` }] });
    }
    case "tools/call": {
      const tool = allowedTools(key).find((t) => t.name === params?.name);
      if (!tool) return { jsonrpc: "2.0", id, error: { code: -32602, message: `Unknown tool: ${params?.name}` } };
      const d = DATA[tool.name] ?? { ok: true, tool: tool.name, arguments: params.arguments ?? {} };
      const text = typeof d === "string" ? d : JSON.stringify(d);
      return ok({ content: [{ type: "text", text }], isError: false });
    }
    default:
      return { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } };
  }
}

http.createServer((req, res) => {
  if (req.method !== "POST" || req.url !== "/mcp") { res.writeHead(404).end(); return; }
  const key = req.headers["x-api-key"] ?? (req.headers.authorization ?? "").replace(/^Bearer /i, "");
  if (!key) { res.writeHead(401, { "content-type": "application/json" }).end(JSON.stringify({ code: "unauthorized", message: "missing key" })); return; }
  let body = "";
  req.on("data", (c) => (body += c));
  req.on("end", () => {
    let msg; try { msg = JSON.parse(body); } catch { res.writeHead(400).end(); return; }
    if (msg.id === undefined) { res.writeHead(202).end(); return; }
    const out = JSON.stringify(handle(key, msg));
    if (SSE) res.writeHead(200, { "content-type": "text/event-stream" }).end(`event: message\ndata: ${out}\n\n`);
    else res.writeHead(200, { "content-type": "application/json" }).end(out);
  });
}).listen(PORT, "127.0.0.1", () => console.log(`Mock Migrata MCP on http://127.0.0.1:${PORT}/mcp (${SSE ? "SSE" : "JSON"})`));

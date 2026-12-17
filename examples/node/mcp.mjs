// Minimal Migrata MCP client for Node.js 18+ (no dependencies).
// The server is stateless Streamable HTTP, so each call is one POST of a JSON-RPC message.
export const DEFAULT_URL = "https://test.api.migrata.systems/mcp"; // sandbox on purpose

export class McpToolError extends Error {
  constructor(tool, body) { super(`${tool} failed: ${typeof body === "string" ? body : JSON.stringify(body)}`); this.tool = tool; this.body = body; }
}

export class McpClient {
  constructor({ url = process.env.MIGRATA_MCP_URL ?? DEFAULT_URL, apiKey = process.env.MIGRATA_API_KEY } = {}) {
    if (!apiKey) throw new Error("Set MIGRATA_API_KEY (see .env.example)");
    this.url = url; this.apiKey = apiKey; this.nextId = 1;
  }

  async rpc(method, params) {
    const id = this.nextId++;
    const body = JSON.stringify({ jsonrpc: "2.0", id, method, params });
    for (let attempt = 0; ; attempt++) {
      const res = await fetch(this.url, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream", "X-Api-Key": this.apiKey },
        body,
      });
      // 429 (60 requests/minute) and 5xx are worth retrying; honour Retry-After.
      if ((res.status === 429 || res.status >= 500) && attempt < 4) {
        const wait = Number(res.headers.get("retry-after")) || 2 ** attempt;
        await new Promise((r) => setTimeout(r, wait * 1000));
        continue;
      }
      const text = await res.text();
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${text}`);
      const msg = parseResponse(text, res.headers.get("content-type") ?? "", id);
      if (msg.error) throw new Error(`MCP error ${msg.error.code}: ${msg.error.message}`);
      return msg.result;
    }
  }

  async listTools() { return (await this.rpc("tools/list", {})).tools; }
  async listResources() { return (await this.rpc("resources/list", {})).resources; }
  async readResource(uri) { return (await this.rpc("resources/read", { uri })).contents.map((c) => c.text).join("\n"); }

  /** Calls a tool and returns its parsed JSON (or raw text, e.g. for CSV). Throws McpToolError on isError. */
  async call(name, args = {}) {
    const result = await this.rpc("tools/call", { name, arguments: args });
    const text = (result.content ?? []).filter((c) => c.type === "text").map((c) => c.text).join("\n");
    let value = text; try { value = JSON.parse(text); } catch { /* plain text such as CSV */ }
    if (result.isError) throw new McpToolError(name, value);
    return value;
  }
}

// The server may answer with plain JSON or with a text/event-stream carrying the JSON-RPC message.
export function parseResponse(text, contentType, id) {
  if (!contentType.includes("text/event-stream")) return JSON.parse(text);
  const messages = text.split(/\r?\n/).filter((l) => l.startsWith("data:")).map((l) => JSON.parse(l.slice(5).trim()));
  const msg = messages.find((m) => m.id === id) ?? messages.at(-1);
  if (!msg) throw new Error("Empty event stream");
  return msg;
}

/** Tool results are sometimes a bare array and sometimes an object wrapping one. */
export function asArray(value) {
  if (Array.isArray(value)) return value;
  if (value && typeof value === "object") for (const v of Object.values(value)) if (Array.isArray(v)) return v;
  return [];
}

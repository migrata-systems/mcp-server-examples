"""Minimal Migrata MCP client for Python 3.9+ (standard library only).

The server is stateless Streamable HTTP: each call is one POST of a JSON-RPC message.
"""
import itertools
import json
import os
import time
import urllib.error
import urllib.request

DEFAULT_URL = "https://test.api.migrata.systems/mcp"  # sandbox on purpose


class McpToolError(Exception):
    def __init__(self, tool, body):
        super().__init__(f"{tool} failed: {body if isinstance(body, str) else json.dumps(body)}")
        self.tool, self.body = tool, body


def parse_response(text, content_type, rpc_id):
    """The server may answer with plain JSON or a text/event-stream carrying the JSON-RPC message."""
    if "text/event-stream" not in content_type:
        return json.loads(text)
    msgs = [json.loads(l[5:].strip()) for l in text.splitlines() if l.startswith("data:")]
    if not msgs:
        raise RuntimeError("Empty event stream")
    return next((m for m in msgs if m.get("id") == rpc_id), msgs[-1])


def as_list(value):
    """Tool results are sometimes a bare list and sometimes an object wrapping one."""
    if isinstance(value, list):
        return value
    if isinstance(value, dict):
        for v in value.values():
            if isinstance(v, list):
                return v
    return []


class McpClient:
    def __init__(self, url=None, api_key=None):
        self.url = url or os.environ.get("MIGRATA_MCP_URL", DEFAULT_URL)
        self.api_key = api_key or os.environ.get("MIGRATA_API_KEY")
        if not self.api_key:
            raise SystemExit("Set MIGRATA_API_KEY (see .env.example)")
        self._ids = itertools.count(1)

    def rpc(self, method, params=None):
        rpc_id = next(self._ids)
        body = json.dumps({"jsonrpc": "2.0", "id": rpc_id, "method": method, "params": params or {}}).encode()
        for attempt in range(5):
            req = urllib.request.Request(self.url, data=body, method="POST", headers={
                "Content-Type": "application/json",
                "Accept": "application/json, text/event-stream",
                "X-Api-Key": self.api_key,
            })
            try:
                with urllib.request.urlopen(req, timeout=60) as res:
                    msg = parse_response(res.read().decode(), res.headers.get("Content-Type", ""), rpc_id)
            except urllib.error.HTTPError as e:
                # 429 (60 requests/minute) and 5xx are worth retrying; honour Retry-After.
                if (e.code == 429 or e.code >= 500) and attempt < 4:
                    time.sleep(float(e.headers.get("Retry-After") or 2 ** attempt))
                    continue
                raise RuntimeError(f"HTTP {e.code}: {e.read().decode()}") from None
            if "error" in msg:
                raise RuntimeError(f"MCP error {msg['error']['code']}: {msg['error']['message']}")
            return msg["result"]

    def list_tools(self):
        return self.rpc("tools/list")["tools"]

    def list_resources(self):
        return self.rpc("resources/list")["resources"]

    def read_resource(self, uri):
        return "\n".join(c.get("text", "") for c in self.rpc("resources/read", {"uri": uri})["contents"])

    def call(self, name, args=None):
        """Calls a tool; returns parsed JSON (or raw text such as CSV). Raises McpToolError on isError."""
        result = self.rpc("tools/call", {"name": name, "arguments": args or {}})
        text = "\n".join(c["text"] for c in result.get("content", []) if c.get("type") == "text")
        try:
            value = json.loads(text)
        except ValueError:
            value = text
        if result.get("isError"):
            raise McpToolError(name, value)
        return value

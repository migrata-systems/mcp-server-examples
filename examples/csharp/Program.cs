// Generic command line for the Migrata MCP server. .NET 8+, no packages.
//   dotnet run -- tools
//   dotnet run -- resources
//   dotnet run -- read migrata://docs/providers
//   dotnet run -- call get_migration '{"id":"mig_abc123"}'
// The server is stateless Streamable HTTP: each call is one POST of a JSON-RPC message.
using System.Net;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;

const string DefaultUrl = "https://test.api.migrata.systems/mcp"; // sandbox on purpose
var url = Environment.GetEnvironmentVariable("MIGRATA_MCP_URL") ?? DefaultUrl;
var key = Environment.GetEnvironmentVariable("MIGRATA_API_KEY");
if (string.IsNullOrEmpty(key)) { Console.Error.WriteLine("Set MIGRATA_API_KEY (see .env.example)"); return 1; }
if (args.Length == 0) { Console.Error.WriteLine("usage: tools | resources | read <uri> | call <tool> [json-args]"); return 2; }

using var http = new HttpClient { Timeout = TimeSpan.FromSeconds(60) };
var nextId = 1;
var pretty = new JsonSerializerOptions { WriteIndented = true };

async Task<JsonNode> Rpc(string method, JsonObject parameters)
{
    var id = nextId++;
    var body = new JsonObject { ["jsonrpc"] = "2.0", ["id"] = id, ["method"] = method, ["params"] = parameters }.ToJsonString();
    for (var attempt = 0; ; attempt++)
    {
        using var req = new HttpRequestMessage(HttpMethod.Post, url) { Content = new StringContent(body, Encoding.UTF8, "application/json") };
        req.Headers.TryAddWithoutValidation("Accept", "application/json, text/event-stream");
        req.Headers.Add("X-Api-Key", key);
        using var res = await http.SendAsync(req);
        var text = await res.Content.ReadAsStringAsync();
        // 429 (60 requests/minute) and 5xx are worth retrying; honour Retry-After.
        if ((res.StatusCode == (HttpStatusCode)429 || (int)res.StatusCode >= 500) && attempt < 4)
        {
            var wait = res.Headers.RetryAfter?.Delta?.TotalSeconds ?? Math.Pow(2, attempt);
            await Task.Delay(TimeSpan.FromSeconds(wait));
            continue;
        }
        if (!res.IsSuccessStatusCode) throw new Exception($"HTTP {(int)res.StatusCode}: {text}");
        // The server may answer with plain JSON or a text/event-stream carrying the JSON-RPC message.
        var msg = (res.Content.Headers.ContentType?.MediaType ?? "").Contains("text/event-stream")
            ? text.Split('\n').Where(l => l.StartsWith("data:")).Select(l => JsonNode.Parse(l[5..].Trim())!).Last()
            : JsonNode.Parse(text)!;
        if (msg["error"] is JsonNode err) throw new Exception($"MCP error {err["code"]}: {err["message"]}");
        return msg["result"]!;
    }
}

try
{
    switch (args[0])
    {
        case "tools":
            foreach (var t in (await Rpc("tools/list", new()))["tools"]!.AsArray())
                Console.WriteLine($"{t!["name"],-32} {t["description"]?.ToString().Split('\n')[0]}");
            break;
        case "resources":
            foreach (var r in (await Rpc("resources/list", new()))["resources"]!.AsArray())
                Console.WriteLine($"{r!["uri"],-32} {r["name"]}");
            break;
        case "read" when args.Length > 1:
            foreach (var c in (await Rpc("resources/read", new() { ["uri"] = args[1] }))["contents"]!.AsArray())
                Console.WriteLine(c!["text"]);
            break;
        case "call" when args.Length > 1:
            var toolArgs = args.Length > 2 ? JsonNode.Parse(args[2])!.AsObject() : new JsonObject();
            var result = await Rpc("tools/call", new() { ["name"] = args[1], ["arguments"] = toolArgs });
            var joined = string.Join("\n", result["content"]!.AsArray().Where(c => c!["type"]?.ToString() == "text").Select(c => c!["text"]!.ToString()));
            if (result["isError"]?.GetValue<bool>() == true) throw new Exception($"{args[1]} failed: {joined}");
            try { Console.WriteLine(JsonSerializer.Serialize(JsonNode.Parse(joined), pretty)); }
            catch (JsonException) { Console.WriteLine(joined); } // plain text such as CSV
            break;
        default:
            Console.Error.WriteLine("usage: tools | resources | read <uri> | call <tool> [json-args]");
            return 2;
    }
    return 0;
}
catch (Exception e) { Console.Error.WriteLine(e.Message); return 1; }

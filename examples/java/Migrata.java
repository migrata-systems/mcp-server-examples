// Generic command line for the Migrata MCP server. Java 17+, JDK only, no build tool:
//   java Migrata.java tools
//   java Migrata.java resources
//   java Migrata.java read migrata://docs/providers
//   java Migrata.java call get_migration '{"id":"mig_abc123"}'
// Output is the server's raw JSON-RPC result (the JDK has no JSON parser); pipe it to jq if you have it.
// The server is stateless Streamable HTTP: each call is one POST of a JSON-RPC message.
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

public class Migrata {
    public static void main(String[] a) throws Exception {
        if (a.length == 0) { System.err.println("usage: tools | resources | read <uri> | call <tool> [json-args]"); System.exit(2); }
        String url = System.getenv().getOrDefault("MIGRATA_MCP_URL", "https://test.api.migrata.systems/mcp"); // sandbox on purpose
        String key = System.getenv("MIGRATA_API_KEY");
        if (key == null || key.isEmpty()) { System.err.println("Set MIGRATA_API_KEY (see .env.example)"); System.exit(1); }

        String method, params;
        switch (a[0]) {
            case "tools" -> { method = "tools/list"; params = "{}"; }
            case "resources" -> { method = "resources/list"; params = "{}"; }
            case "read" -> { method = "resources/read"; params = "{\"uri\":\"" + a[1].replace("\"", "\\\"") + "\"}"; }
            case "call" -> { method = "tools/call"; params = "{\"name\":\"" + a[1] + "\",\"arguments\":" + (a.length > 2 ? a[2] : "{}") + "}"; }
            default -> { System.err.println("unknown command " + a[0]); System.exit(2); return; }
        }
        String body = "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"" + method + "\",\"params\":" + params + "}";
        HttpClient http = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(30)).build();

        for (int attempt = 0; ; attempt++) {
            HttpRequest req = HttpRequest.newBuilder(URI.create(url)).timeout(Duration.ofSeconds(60))
                .header("Content-Type", "application/json").header("Accept", "application/json, text/event-stream")
                .header("X-Api-Key", key).POST(HttpRequest.BodyPublishers.ofString(body)).build();
            HttpResponse<String> res = http.send(req, HttpResponse.BodyHandlers.ofString());
            // 429 (60 requests/minute) and 5xx are worth retrying; honour Retry-After.
            if ((res.statusCode() == 429 || res.statusCode() >= 500) && attempt < 4) {
                long wait = res.headers().firstValue("Retry-After").map(Long::parseLong).orElse(1L << attempt);
                Thread.sleep(wait * 1000);
                continue;
            }
            if (res.statusCode() >= 400) { System.err.println("HTTP " + res.statusCode() + ": " + res.body()); System.exit(1); }
            String out = res.body();
            if (res.headers().firstValue("Content-Type").orElse("").contains("text/event-stream")) {
                // The JSON-RPC message arrives on "data:" lines.
                StringBuilder sb = new StringBuilder();
                for (String line : out.split("\\R")) if (line.startsWith("data:")) sb.append(line.substring(5).trim()).append('\n');
                out = sb.toString().trim();
            }
            System.out.println(out);
            return;
        }
    }
}

// Generic command line for the Migrata MCP server. Go 1.21+, standard library only.
//
//	go run . tools
//	go run . resources
//	go run . read migrata://docs/providers
//	go run . call get_migration '{"id":"mig_abc123"}'
//
// The server is stateless Streamable HTTP: each call is one POST of a JSON-RPC message.
package main

import (
	"bufio"
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
	"strconv"
	"strings"
	"time"
)

const defaultURL = "https://test.api.migrata.systems/mcp" // sandbox on purpose

type rpcResponse struct {
	ID     json.RawMessage `json:"id"`
	Result json.RawMessage `json:"result"`
	Error  *struct {
		Code    int    `json:"code"`
		Message string `json:"message"`
	} `json:"error"`
}

var nextID = 1

func rpc(method string, params any) (json.RawMessage, error) {
	url := os.Getenv("MIGRATA_MCP_URL")
	if url == "" {
		url = defaultURL
	}
	key := os.Getenv("MIGRATA_API_KEY")
	if key == "" {
		return nil, fmt.Errorf("set MIGRATA_API_KEY (see .env.example)")
	}
	id := nextID
	nextID++
	body, _ := json.Marshal(map[string]any{"jsonrpc": "2.0", "id": id, "method": method, "params": params})

	for attempt := 0; ; attempt++ {
		req, _ := http.NewRequest("POST", url, bytes.NewReader(body))
		req.Header.Set("Content-Type", "application/json")
		req.Header.Set("Accept", "application/json, text/event-stream")
		req.Header.Set("X-Api-Key", key)
		res, err := (&http.Client{Timeout: 60 * time.Second}).Do(req)
		if err != nil {
			return nil, err
		}
		raw, _ := io.ReadAll(res.Body)
		res.Body.Close()
		// 429 (60 requests/minute) and 5xx are worth retrying; honour Retry-After.
		if (res.StatusCode == 429 || res.StatusCode >= 500) && attempt < 4 {
			wait := 1 << attempt
			if s, err := strconv.Atoi(res.Header.Get("Retry-After")); err == nil {
				wait = s
			}
			time.Sleep(time.Duration(wait) * time.Second)
			continue
		}
		if res.StatusCode >= 400 {
			return nil, fmt.Errorf("HTTP %d: %s", res.StatusCode, raw)
		}
		msg, err := parse(raw, res.Header.Get("Content-Type"), id)
		if err != nil {
			return nil, err
		}
		if msg.Error != nil {
			return nil, fmt.Errorf("MCP error %d: %s", msg.Error.Code, msg.Error.Message)
		}
		return msg.Result, nil
	}
}

// The server may answer with plain JSON or a text/event-stream carrying the JSON-RPC message.
func parse(raw []byte, contentType string, id int) (rpcResponse, error) {
	var msg rpcResponse
	if !strings.Contains(contentType, "text/event-stream") {
		return msg, json.Unmarshal(raw, &msg)
	}
	found := false
	sc := bufio.NewScanner(bytes.NewReader(raw))
	sc.Buffer(make([]byte, 1<<20), 16<<20)
	for sc.Scan() {
		line := sc.Text()
		if !strings.HasPrefix(line, "data:") {
			continue
		}
		var m rpcResponse
		if json.Unmarshal([]byte(strings.TrimSpace(line[5:])), &m) == nil {
			msg, found = m, true
			if string(m.ID) == strconv.Itoa(id) {
				break
			}
		}
	}
	if !found {
		return msg, fmt.Errorf("empty event stream")
	}
	return msg, nil
}

func pretty(v json.RawMessage) string {
	var out bytes.Buffer
	if json.Indent(&out, v, "", "  ") != nil {
		return string(v)
	}
	return out.String()
}

func main() {
	if len(os.Args) < 2 {
		fmt.Fprintln(os.Stderr, "usage: tools | resources | read <uri> | call <tool> [json-args]")
		os.Exit(2)
	}
	cmd, args := os.Args[1], os.Args[2:]
	var result json.RawMessage
	var err error
	switch {
	case cmd == "tools":
		result, err = rpc("tools/list", map[string]any{})
		if err == nil {
			var r struct{ Tools []struct{ Name, Description string } }
			json.Unmarshal(result, &r)
			for _, t := range r.Tools {
				fmt.Printf("%-32s %s\n", t.Name, strings.SplitN(t.Description, "\n", 2)[0])
			}
		}
	case cmd == "resources":
		result, err = rpc("resources/list", map[string]any{})
		if err == nil {
			var r struct{ Resources []struct{ URI, Name string } }
			json.Unmarshal(result, &r)
			for _, x := range r.Resources {
				fmt.Printf("%-32s %s\n", x.URI, x.Name)
			}
		}
	case cmd == "read" && len(args) > 0:
		result, err = rpc("resources/read", map[string]any{"uri": args[0]})
		if err == nil {
			var r struct{ Contents []struct{ Text string } }
			json.Unmarshal(result, &r)
			for _, c := range r.Contents {
				fmt.Println(c.Text)
			}
		}
	case cmd == "call" && len(args) > 0:
		toolArgs := map[string]any{}
		if len(args) > 1 {
			if e := json.Unmarshal([]byte(args[1]), &toolArgs); e != nil {
				err = fmt.Errorf("arguments must be a JSON object: %w", e)
				break
			}
		}
		result, err = rpc("tools/call", map[string]any{"name": args[0], "arguments": toolArgs})
		if err == nil {
			var r struct {
				Content []struct{ Type, Text string }
				IsError bool
			}
			json.Unmarshal(result, &r)
			var text []string
			for _, c := range r.Content {
				if c.Type == "text" {
					text = append(text, c.Text)
				}
			}
			joined := strings.Join(text, "\n")
			if r.IsError {
				err = fmt.Errorf("%s failed: %s", args[0], joined)
			} else if json.Valid([]byte(joined)) {
				fmt.Println(pretty(json.RawMessage(joined)))
			} else {
				fmt.Println(joined) // plain text such as CSV
			}
		}
	default:
		err = fmt.Errorf("usage: tools | resources | read <uri> | call <tool> [json-args]")
	}
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}

#!/usr/bin/env node
// Regenerates the per-agent instruction files from agents/core.md.
//   node scripts/build-agent-files.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const core = readFileSync(new URL("../agents/core.md", import.meta.url), "utf8");
const banner = "<!-- Generated from agents/core.md by scripts/build-agent-files.mjs. Edit core.md, then rebuild. -->\n";
const targets = {
  // OpenAI Codex, Amp, Aider, Zed and any agent that reads AGENTS.md
  "agents/AGENTS.md": `${banner}${core}`,
  // Gemini CLI
  "agents/GEMINI.md": `${banner}${core}`,
  // Claude Code project memory
  "agents/CLAUDE.md": `${banner}${core}`,
  // Cursor project rule
  "agents/cursor/migrata-mcp.mdc": `---\ndescription: Rules for using the Migrata Systems MCP server (migrations, bulk migrations, MSP operations)\nalwaysApply: false\n---\n${banner}${core}`,
  // GitHub Copilot (VS Code, github.com)
  "agents/copilot/copilot-instructions.md": `${banner}${core}`,
  // Cline rule
  "agents/cline/migrata-mcp.md": `${banner}${core}`,
  // Windsurf rule
  "agents/windsurf/migrata-mcp.md": `---\ntrigger: model_decision\ndescription: Rules for using the Migrata Systems MCP server (migrations, bulk migrations, MSP operations)\n---\n${banner}${core}`,
};
for (const [path, text] of Object.entries(targets)) {
  const file = new URL(`../${path}`, import.meta.url);
  mkdirSync(dirname(file.pathname.replace(/^\/([A-Za-z]:)/, "$1")), { recursive: true });
  writeFileSync(file, text);
  console.log("wrote", path);
}

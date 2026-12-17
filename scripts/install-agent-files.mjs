#!/usr/bin/env node
// Copies the instruction file (and skills, for Claude Code) for one agent into a project.
//   node scripts/install-agent-files.mjs <claude|cursor|copilot|windsurf|gemini|codex|grok|cline|hermes|openclaw> <project-dir>
// hermes installs the skills to <dir>/.hermes/skills (pass ~ for your user profile); openclaw to <dir>/.agents/skills.
import { cpSync, copyFileSync, mkdirSync, existsSync, appendFileSync, readFileSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const repo = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const [agent, dir] = process.argv.slice(2);
const copy = (from, to) => { mkdirSync(dirname(to), { recursive: true }); copyFileSync(join(repo, from), to); console.log("wrote", to); };
if (!agent || !dir) { console.error("usage: install-agent-files.mjs <claude|cursor|copilot|windsurf|gemini|codex|grok|cline|hermes|openclaw> <project-dir>"); process.exit(2); }
const p = resolve(dir);
if (!existsSync(p)) { console.error(`No such directory: ${p}`); process.exit(1); }

switch (agent) {
  case "claude": {
    cpSync(join(repo, "skills"), join(p, ".claude/skills"), { recursive: true }); console.log("wrote", join(p, ".claude/skills"));
    const memory = join(p, "CLAUDE.md"), add = readFileSync(join(repo, "agents/CLAUDE.md"), "utf8");
    if (existsSync(memory) && readFileSync(memory, "utf8").includes("Working with the Migrata Systems MCP server")) console.log("CLAUDE.md already has the briefing");
    else { appendFileSync(memory, `\n${add}`); console.log("appended to", memory); }
    break;
  }
  case "cursor": copy("agents/cursor/migrata-mcp.mdc", join(p, ".cursor/rules/migrata-mcp.mdc")); break;
  case "copilot": copy("agents/copilot/copilot-instructions.md", join(p, ".github/copilot-instructions.md")); break;
  case "windsurf": copy("agents/windsurf/migrata-mcp.md", join(p, ".windsurf/rules/migrata-mcp.md")); break;
  case "gemini": copy("agents/GEMINI.md", join(p, "GEMINI.md")); break;
  case "codex": copy("agents/AGENTS.md", join(p, "AGENTS.md")); break;
  case "grok": copy("agents/AGENTS.md", join(p, "AGENTS.md")); break;
  case "cline": copy("agents/cline/migrata-mcp.md", join(p, ".clinerules/migrata-mcp.md")); break;
  case "hermes": cpSync(join(repo, "skills"), join(p, ".hermes/skills"), { recursive: true }); console.log("wrote", join(p, ".hermes/skills")); break;
  case "openclaw": cpSync(join(repo, "skills"), join(p, ".agents/skills"), { recursive: true }); console.log("wrote", join(p, ".agents/skills")); break;
  default: console.error(`Unknown agent: ${agent}`); process.exit(2);
}

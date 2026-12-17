# Claude Code

```bash
# start with a read-only key
claude mcp add --transport http migrata-systems https://api.migrata.systems/mcp \
  --header "X-Api-Key: $MIGRATA_API_KEY"
```

For production use `https://api.migrata.systems/mcp` and your production key. Add `--scope project` to write it to `.mcp.json` for the team (keep the key out of that file: use an environment variable there, `"X-Api-Key": "${MIGRATA_API_KEY}"`), or `--scope user` for all your projects.

Then install the skills: `node scripts/install-agent-files.mjs claude <your-project>`.

Check with `claude mcp list`, then ask: *"Run the Migrata morning triage."*

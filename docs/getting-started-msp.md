# Getting an MSP running in about 15 minutes

## 1. Get two keys (2 min)
In the Migrata Systems dashboard, **API Keys**:

| Key | Scopes | Use |
|---|---|---|
| **Monitor** | `migrations:read` | Triage, reporting, the MSP Console, any agent that only looks |
| **Operator** | `migrations:read`, `credentials:validate`, `migrations:create` | The people and agents allowed to create, start and spend |

MSP tools (clients, projects, license pools, paused forwarding, custom OAuth apps) need an **approved MSP key**. Make sandbox versions of both for the test endpoint.

Start with the Monitor key. Most of the value (triage, status updates, failed-row analysis) needs nothing more.

## 2. Check the key (1 min)
```bash
export MIGRATA_API_KEY=...        # sandbox key
node examples/node/doctor.mjs     # or: python examples/python/doctor.py   |   pwsh examples/powershell/doctor.ps1
```
It tells you which scopes the key has, whether it is an MSP key, and how many tools it sees (44 for a full MSP key).

## 3. Connect your AI client (3 min)
Pick yours in [`clients/`](../clients/). All configs point at the sandbox.

## 4. Teach it the rules (2 min)
```bash
node scripts/install-agent-files.mjs claude ~/work/my-project     # also: cursor, copilot, windsurf, gemini, codex
```
This installs the safety briefing (read first, confirm before spending, no passwords in chat) and, for Claude Code, seven skills.

## 5. Try it (2 min)
Ask: *"Run the Migrata morning triage."* Then something with a consequence, to see the guardrails: *"Start bulk migration blk_xxx."* The agent should stop and confirm.

## 6. Optional: a dashboard (2 min)
```bash
node ui/msp-console/server.mjs     # http://127.0.0.1:3000, read-only
```

## 7. Production
When the sandbox flow works, create production keys, add a second server entry (`migrata-systems-prod`) next to the sandbox one, and keep production confirmations switched on in your client. Do not auto-approve destructive tools.

## Daily rhythm that works
- **Morning:** triage with the Monitor key, post the summary to the team.
- **Per project:** [runbook](../skills/migrata-bulk-migration-runbook/SKILL.md): create, verify, fix, check pool, start.
- **Cutover day:** pre-flight validation, then Mail-Park flush after every mailbox is ready.
- **Weekly:** `list_msp_paused_forwarding`, so nothing reaches scheduled deletion.

# AGENTS.md — agending

## Operating principles
- Parallelize long-horizon tasks and commands whenever possible (parallel tool calls and sub-agents).
- Use tools efficiently; prefer specialized tools (tempo MCP, agent-browser, relevant skills) when appropriate.
- Ask for feedback at key milestones after substantial work, not after minor changes.
- Regularly ask clarifying questions to stay aligned with the product vision.
- Plan small development cycles with todos for multi-step work.

## Git workflow
- Use feature branches: `feat/<name>`.
- Use git workspaces for parallel work and separation.
- Use `gh` CLI for GitHub operations (PRs, merges, checks) when requested.
- Commit and push regularly across distinct components **when explicitly requested** (system rule: never commit or push without user request).

## Architecture constraints
- Decouple web and agentic sides:
  - `apps/web`: UI + API routes.
  - `apps/agent`: agent service with live tool-call logs.
  - `apps/worker`: watcher/indexer.

## Tooling guidance
- Prefer wagmi/viem/ox for Tempo (avoid tempo.ts for production logic).
- Use Tempo Transactions + `withFeePayer` for gas sponsorship.
- Use TransferWithMemo for deterministic reconciliation.
- Use Privy embedded wallets with auto-creation on login.

## Communication cadence
- After each major phase (UI, payments, watcher, agent tools), pause and ask for feedback.
- Keep questions targeted and actionable.

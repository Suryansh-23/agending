# Phase 12 — Dev Split: Web vs Agent Service

## Objective
Decouple the agentic side from the web server so you can run and observe it independently.

## Components
- `apps/web`: Next.js UI + API routes
- `apps/agent`: Agent orchestration service (Gemini, tool calls, logs)
- `apps/worker`: Chain watcher

## Agent service responsibilities
- LLM calls (Gemini 3 Flash)
- Tool routing to web APIs
- Streaming logs: reasoning summaries, tool calls, decisions

## Agent service API (local)
```
POST /agent/chat
  body: { sessionId, message }
  returns: streaming response + tool-call events

GET /agent/events
  returns: SSE event log for live console
```

## Dev workflow
```mermaid
sequenceDiagram
  participant Dev as Developer
  participant Web as apps/web
  participant Agent as apps/agent
  participant Worker as apps/worker

  Dev->>Web: pnpm dev
  Dev->>Agent: pnpm dev
  Dev->>Worker: pnpm dev
  Agent->>Web: tool calls (invoice, catalog, credit)
  Agent-->>Dev: SSE logs
```

## Pseudocode (agent logging)
```
onToolCall(name, args, result):
  append to event stream
  send to /agent/events subscribers
```

## Owner
- Agent role

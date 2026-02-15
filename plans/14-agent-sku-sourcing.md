# Phase 14 — Agent SKU Sourcing (Vend-style)

## Objective
Let the agent source and auto-create new digital goods with policy controls.

## SKU sourcing policy
- Allowed categories: prompts, code snippets, reports, art packs, skill tokens.
- Price clamp: base +/- 20% (configurable).
- Asset allowlist: only upload to approved storage path.
- Human override: owner can disable auto-publish.

## Flow
```mermaid
sequenceDiagram
  participant Agent
  participant API
  participant DB
  Agent->>API: catalog.createSku(...)
  API->>DB: insert SKU (pending/active)
  API-->>Agent: SKU created
```

## Pseudocode (server tool)
```
catalog.createSku(payload):
  validate payload
  enforce policy clamps
  if autoPublish:
    status = active
  else:
    status = pending
  insert SKU
  return skuId
```

## Guardrails
- No creation without title/description/price/asset key.
- Asset must exist in storage.
- Reject if price outside policy.

## Owner
- Agent role

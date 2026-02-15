# Phase 8 — Chat Orchestrator + Tooling

## Objective
Agent is the storefront operator with guarded tool access,
and can auto-create new SKUs within policy constraints.

## Tool schema (v0)
```ts
catalog.search({ query })
catalog.getSku({ skuId })
cart.add({ skuId, qty })
cart.remove({ skuId })
invoice.create({ cartId, token })
invoice.status({ invoiceId })
fulfill.claim({ invoiceId })
pricing.propose({ skuId, newPrice })
credit.issue({ invoiceId, amount, reason })
catalog.createSku({ title, description, price, tags, assetKey, previewKey })
catalog.updateSku({ skuId, patch })
```

## Guardrails
- Never emit raw payment instructions.
- Never claim delivery unless invoice is paid.
- Never invent SKUs/prices.
- Pricing change clamped on backend.
- New SKU auto-creation is allowed only within policy (price band, asset allowlist).

## Chat pipeline pseudocode
```
onMessage(sessionId, message):
  tools = [catalog.search, invoice.create, ...]
  agent = llm(system_prompt, tools)
  response = agent(message)
  stream to UI
```

## LLM
- Gemini 3 Flash
- Streaming via Vercel AI SDK or direct API

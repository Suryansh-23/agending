# agending MVP Plan — Overview

## Goals (v0)
- Chat-first storefront with a manager agent that can bundle, invoice, and support.
- Gasless checkout on Tempo testnet via sponsored Tempo Transactions.
- Deterministic reconciliation using TIP-20 TransferWithMemo (bytes32 memo).
- Human and agent buyers supported.
- Manager agent has real authority with guardrails (Access Keys + server-side tx firewall).
- Agent can auto-create SKUs (Vend-style sourcing) within policy clamps.

## Non-goals (v0)
- Multi-store launchpad.
- Arbitrary creator splits or payouts.
- Sophisticated DRM or inventory.
- Dynamic pricing ML.

## Repo layout (monorepo)
```
agending/
  apps/web/           # Next.js storefront + chat + admin
  apps/worker/        # watcher/indexer
  packages/shared/    # types + memo + pricing
  prisma/             # database schema
  plans/              # this plan set
```

## Architecture
- Web app provides UI + API routes.
- Agent service is decoupled from web for dev visibility and independent iteration.
- Worker watches TransferWithMemo events and reconciles invoices.
- Shared package centralizes types and memo/pricing policy.
- Storage is local filesystem by default; MinIO optional; R2 optional.

```mermaid
flowchart LR
  User((Buyer)) -->|Chat + Browse| Web[apps/web]
  Web -->|REST/JSON| API[API routes]
  API --> DB[(SQLite/Prisma)]
  API --> Storage[(Local FS / MinIO)]
  Web -->|transferWithMemo| Chain[(Tempo Testnet)]
  Worker[apps/worker] -->|watch logs| Chain
  Worker -->|mark paid + entitlements| DB
  AgentSvc[apps/agent] -->|tools| API
  AgentSvc -->|LLM calls| Gemini[(Gemini 3 Flash)]
  AgentSvc -->|logs/SSE| AgentUI[(Agent Console)]
```

## Payment sequence (happy path)
```mermaid
sequenceDiagram
  participant U as User
  participant W as Web
  participant A as API
  participant C as Tempo
  participant X as Worker
  participant S as Storage

  U->>W: chat, add to cart
  W->>A: POST /api/invoice
  A->>A: compute amount + memo
  A-->>W: invoice object
  U->>W: click Pay
  W->>C: transferWithMemo (feePayer: true)
  C-->>W: txHash
  X->>C: watch TransferWithMemo
  X->>A: mark invoice paid
  A->>S: mint entitlement + signed URL
  U->>W: claim
  W->>A: POST /api/claim
  A-->>W: download link
```

## LLM provider
- Google model: Gemini 3 Flash (Google AI Studio API).

## Storage choice (v0)
- Default: local filesystem + token-gated download endpoint.
- Optional: MinIO for local S3-compatible signed URLs.
- R2 is optional; not required for MVP.

## Dev ergonomics (multi-terminal)
- Terminal A: `apps/web` (Next.js + API routes)
- Terminal B: `apps/agent` (agent service + live tool logs)
- Terminal C: `apps/worker` (watcher/indexer)

## Phase owners (role-based)
- Frontend: UI + chat + payment panel
- Backend: API routes + DB + storage
- Agent: agent service + tools
- Infra: worker + chain integration

## Type system references
- TypeScript for all apps.
- Zod for API validation (request/response schemas).
- Prisma for DB schema and typed client.

## References
- Sponsor user fees: https://docs.tempo.xyz/guide/payments/sponsor-user-fees
- Transfer memos: https://docs.tempo.xyz/guide/payments/transfer-memos
- TIP-20 spec: https://docs.tempo.xyz/protocol/tip20/spec
- Access Keys: https://docs.tempo.xyz/protocol/transactions/spec-tempo-transaction
- Privy auto wallet creation: https://docs.privy.io/basics/react/advanced/automatic-wallet-creation
- Workspace: privy-next-tempo/, examples/payments/, tempo-apps/apps/fee-payer/

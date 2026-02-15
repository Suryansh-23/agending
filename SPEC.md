# agending — MVP SPEC (v0)

A chat-first, agent-managed digital-goods “vending machine” built on **Tempo** with **Privy embedded wallets** for onboarding and **Tempo Transactions** for payments, memos, and gas sponsorship.

> Design intent: feel like Anthropic/Andon Labs’ “Project Vend” (an autonomous shopkeeper) **without** becoming “Shopify + chatbot” by giving the manager agent **real, bounded authority** with **protocol-enforced guardrails**.

---

## 0) TL;DR demo (what judges should see in 90 seconds)

1. User opens `agending` store link → sees a small catalog (3–6 SKUs).
2. User chats: “I want a code fragment + alpha report, can you bundle?”
3. Manager agent proposes a bundle + generates an **invoice** (amount/token + memo + pay-to).
4. User clicks **Pay (gasless)** → Privy embedded wallet signs → Tempo fee sponsorship pays fees.
5. Backend watches **TIP-20 `TransferWithMemo`** event → marks invoice paid → unlocks download links.
6. Optional “Vend-like autonomy moment”: user asks for refund/store credit; agent issues it **within a daily budget** (enforced by Tempo **Access Key spending limits**).

---

## 1) Goals and non-goals

### Goals
- **Chat is the primary interface** for shopping (concierge/negotiation/bundling).
- **Gasless checkout** for humans (fee sponsorship) on Tempo testnet.
- **Deterministic reconciliation** using TIP-20 memos (`bytes32`) + event watching.
- **Both humans and agents can buy**:
  - humans via UI + Privy embedded wallets
  - agents via simple API (quote/invoice) + onchain payment
- **Manager agent has real authority** but it is bounded and safe:
  - can propose price changes (clamped by policy)
  - can issue store credit/refunds within a capped budget (Access Key spending limits)

### Non-goals (v0)
- Multi-store “launchpad”.
- Arbitrary creator payouts/splits.
- Complex inventory/restocking.
- Sophisticated DRM or anti-piracy (we’ll use signed URLs + TTL).
- Dynamic pricing ML. Simple heuristics + policy clamps only.

---

## 2) Tempo and Privy assumptions (locked for v0)

### Network
- Tempo Testnet (Moderato)
  - chainId: `42431`
  - RPC: `https://rpc.moderato.tempo.xyz`
  - Explorer: `https://explore.tempo.xyz`
  - Faucet RPC method: `tempo_fundAddress`
  - Faucet tokens:
    - pathUSD: `0x20c0000000000000000000000000000000000000`
    - AlphaUSD: `0x20c0000000000000000000000000000000000001`
    - BetaUSD: `0x20c0000000000000000000000000000000000002`
    - ThetaUSD: `0x20c0000000000000000000000000000000000003`

Sources:
- Connection details: https://docs.tempo.xyz/quickstart/connection-details
- Faucet tokens: https://docs.tempo.xyz/guide/use-accounts/add-funds

### Key Tempo primitives we will use
- **Tempo Transactions** (EIP-2718 typed tx) with:
  - gas sponsorship
  - (optional) call batching
  - access keys with spending limits
- **TIP-20 `transferWithMemo`** and the `TransferWithMemo` event for reconciliation.
- **Public testnet fee payer**: `https://sponsor.moderato.tempo.xyz`

Sources:
- TempoTransaction spec: https://docs.tempo.xyz/protocol/transactions/spec-tempo-transaction
- Sponsor fees: https://docs.tempo.xyz/guide/payments/sponsor-user-fees
- Transfer memos: https://docs.tempo.xyz/guide/payments/transfer-memos
- TIP-20 memos: https://docs.tempo.xyz/protocol/tip20/spec
- Access Keys precompile: https://docs.tempo.xyz/protocol/transactions/AccountKeychain

### Privy
- Use **Privy embedded wallets** for human buyers (and optionally owner).
- Configure **automatic wallet creation on login** for Ethereum embedded wallets.

Source:
- https://docs.privy.io/basics/react/advanced/automatic-wallet-creation

---

## 3) Product scope (v0)

### Storefront features
- Catalog page:
  - 3–6 SKUs (digital goods): artwork pack, code fragment, alpha report PDF, prompt pack, “skill token” (claimable link).
- Product detail:
  - description, preview, price in one stablecoin (AlphaUSD default).
- Chat page:
  - persistent thread per user session.
  - “Add to cart” from agent suggestions.
  - “Generate invoice” CTA.

### Checkout / payment
- Invoice: token + amount + pay-to + memo (bytes32) + expiry.
- Payment:
  - human: one-click pay (gasless via sponsorship) sending TIP-20 `transferWithMemo`.
  - agent: gets invoice via API, pays onchain with memo.

### Fulfillment
- On payment confirmation:
  - generate entitlement record
  - provide signed download URLs with TTL (e.g., 10 minutes)
  - show “Claim” screen

### Manager agent capabilities (Vend-like autonomy but safe)
**Allowed (v0):**
- Answer questions, recommend products, create bundles.
- Generate invoices.
- Propose price changes (within policy band) – *applied automatically by backend if within clamps*.
- Issue **store credit/refunds** up to a daily budget:
  - implemented as TIP-20 transfers from store treasury to buyer with memo `CREDIT:<invoiceId>`.

**Not allowed (v0):**
- Create new SKUs.
- Upload/replace assets.
- Change payout address.
- Transfer funds to arbitrary addresses not related to a paid invoice or approved allowlist.
- Any “freeform” payment instructions to users.

---

## 4) Roles and permissions

### Buyer (human)
- Auth: Privy login (email/phone).
- Wallet: embedded EVM wallet created on login.
- Actions:
  - browse + chat
  - request invoice
  - pay (gasless)
  - claim goods

### Buyer (agent)
- No UI.
- Uses API to:
  - fetch catalog
  - request invoice
  - pay onchain (its own wallet)
  - claim goods (token-based claim)

### Owner
- Can:
  - create/edit SKUs (admin UI)
  - view orders
  - top up store treasury
  - provision the manager agent Access Key (one-time)
  - override price clamps and refund budgets

### Manager agent
- Can:
  - call server tools (invoice, bundling, pricing proposal)
  - (optional) sign limited transactions using an **Access Key** stored server-side
- Must not:
  - sign arbitrary transactions
  - output raw addresses as “instructions”

---

## 5) Key differentiators (not Shopify)

To maintain the “Project Vend” vibe, agending must satisfy:

1) **Manager agent is the operator**
   - It can actually run promotions/refunds/credits within a budget.
2) **Authority is real but bounded**
   - enforced via Tempo **Access Keys spending limits** + server-side tx firewall.
3) **Chat is the store**
   - everything (browse, bundle, invoice) can happen via chat and tool calls.
4) **Payments are verifiable**
   - memos link every invoice to an onchain tx deterministically.

---

## 6) System architecture

### Components
1) **Web app** (Next.js / React)
   - Storefront UI
   - Chat UI
   - Admin UI (minimal)

2) **Backend API** (Next.js API routes or Hono/Express)
   - Catalog + invoice endpoints
   - Chat orchestrator (LLM + tool calling)
   - Fulfillment service (signed URLs)
   - Agent buyer API

3) **Indexer / watcher** (Node worker)
   - Watches TIP-20 `TransferWithMemo` events for the supported stablecoin(s)
   - Reconciles invoices → orders → entitlements

4) **Storage** (R2/S3)
   - Digital goods blobs
   - Preview media

5) **DB** (SQLite + Prisma for v0; can switch to Postgres)
   - SKUs, invoices, orders, entitlements, user mapping

### Data flow (happy path)
User chat → agent creates invoice → user pays onchain with memo → watcher sees event → marks paid → returns signed download URLs.

---

## 7) Onchain design (minimal)

### We do NOT need a custom smart contract in v0
We can implement the store using only:
- TIP-20 transfers to store treasury address
- memos for reconciliation
- optional refunds/credits as TIP-20 transfers back to buyer

This keeps shipping fast and avoids verification overhead.

### Memo format (bytes32)
Memos are fixed 32 bytes (TIP-20 spec). Use a short ASCII prefix + compact ID, or a hash.

Recommended v0:
- `memo = keccak256("agending:" + invoiceId)` truncated to 32 bytes (full bytes32)
- Store the readable invoiceId offchain; memo is the linkage key

Alternative (readable):
- `memo = bytes32("INV_" + base32(invoiceShortId))` padded
- Only works if you keep it short.

### Payment token
- Default: AlphaUSD (6 decimals)
- Allow BetaUSD later (same flow).

---

## 8) Tempo Transactions usage (v0)

### Gas sponsorship (human checkout)
Use Wagmi + Viem Tempo helpers with a fee payer transport. Tempo provides a public testnet sponsor:
- `https://sponsor.moderato.tempo.xyz`

Implementation outline:
- Configure wagmi transport with `withFeePayer(http(), http(SPONSOR_URL))`
- When sending tx, set `feePayer: true`

Source:
- https://docs.tempo.xyz/guide/payments/sponsor-user-fees

### Access Keys (manager authority)
We will provision an Access Key for the store account (the treasury address) so the manager can issue refunds/credits within a strict budget.

Key points (from spec):
- Access Keys can have:
  - expiry timestamp
  - per-TIP20 token spending limits
- Spending limits are enforced for TIP-20 `transfer`, `transferWithMemo`, `approve`, `startReward` when direct EOA calls.
- Access Keys cannot call key management precompile functions.

Sources:
- https://docs.tempo.xyz/protocol/transactions/spec-tempo-transaction
- https://docs.tempo.xyz/protocol/transactions/AccountKeychain

#### Practical v0 implementation of Access Keys
- Store account: the “shop treasury” is a normal EOA (secp256k1) controlled via Privy (owner).
- Owner provisions an access key:
  - Generate a fresh secp256k1 keypair server-side (agent key).
  - Owner signs a `KeyAuthorization` over it (through app flow).
  - Backend stores:
    - agent private key (encrypted at rest)
    - signed key authorization payload
- Refund tx builder:
  - only allows TIP-20 calls to approved stablecoin addresses
  - only allows `transferWithMemo(to, amount, memo)` with:
    - `to` = buyer wallet for a paid invoice, or
    - `to` = allowlisted addresses (optional)
  - sets `from` = store treasury

**Security note:** spending limits are not a complete sandbox; enforce a server-side tx allowlist (“tx firewall”).

---

## 9) Agent design

### Agent “job”
- Provide a delightful shopkeeper experience:
  - ask clarifying questions
  - recommend
  - bundle
  - generate invoice
  - handle post-purchase support

### Hard rules (must be in system prompt + tool layer)
- Never output raw addresses as payment instructions.
- Never claim delivery unless `checkInvoice()` confirms paid.
- Never offer discounts outside allowed coupon rules.
- Never invent SKUs or prices.

### Tools (v0)
1) `catalog.search({query})`
2) `catalog.getSku({skuId})`
3) `cart.add({skuId, qty})`
4) `cart.remove({skuId})`
5) `invoice.create({cartId, token}) -> {invoiceId, amount, token, payTo, memoBytes32, expiresAt}`
6) `invoice.status({invoiceId}) -> {pending|paid|expired, txHash?}`
7) `fulfill.claim({invoiceId}) -> {downloadLinks[] | claimCode}`  (only if paid)
8) `pricing.propose({skuId, newPrice}) -> {accepted|rejected, appliedPrice}`
9) `credit.issue({invoiceId, amount, reason}) -> {txHash}` (only if paid + within budget)

### Pricing policy clamp
- Each SKU has:
  - `basePrice`
  - `minPrice = basePrice * 0.8`
  - `maxPrice = basePrice * 1.2`
- Agent can propose new price; backend clamps to range.
- Optional: agent may apply time-limited price change (1h) via scheduled revert (offchain timer).

### Credit/refund policy
- Two types:
  1) **Full refund** (rare): only within 5 minutes of purchase OR owner approval.
  2) **Store credit** (primary): agent can issue within daily cap.

Mechanics:
- A “credit” is a TIP-20 transfer from store treasury to buyer with memo:
  - `memo = keccak256("agending:credit:" + invoiceId)`
- Store credit budget is enforced by Access Key spending limits and a server-side daily budget counter.

---

## 10) Backend API spec (v0)

### Public endpoints
- `GET /api/catalog`
- `GET /api/sku/:id`
- `POST /api/invoice`  
  body: `{ skuIds: string[], token: "AlphaUSD" | "BetaUSD" }`
- `GET /api/invoice/:id`
- `POST /api/claim`  
  body: `{ invoiceId }` → returns download links if paid
- `POST /api/chat`  
  body: `{ sessionId, message }` → streaming response (SSE optional)

### Agent endpoints
- `GET /api/agent/catalog`
- `POST /api/agent/invoice`
- `POST /api/agent/claim`
- (Optional) `GET /api/agent/openapi.json`

### Admin endpoints
- `POST /api/admin/sku`
- `PATCH /api/admin/sku/:id`
- `GET /api/admin/orders`

Auth:
- Buyers: Privy auth session (JWT) for UI flows
- Agents: API key per agent client (simple header)

---

## 11) Database schema (suggested)

### tables
- `users`
  - `id`
  - `privyUserId`
  - `createdAt`

- `wallets`
  - `id`
  - `userId`
  - `address`
  - `type` ("privy-embedded" | "external")
  - `createdAt`

- `skus`
  - `id`
  - `title`
  - `description`
  - `tags[]`
  - `basePrice` (decimal string)
  - `currency` ("AlphaUSD")
  - `assetKey` (storage key)
  - `previewKey`
  - `isActive`
  - `createdAt`

- `invoices`
  - `id` (uuid)
  - `buyerWallet` (address)
  - `payTo` (address)
  - `token` (address)
  - `amount` (uint string)
  - `memo` (bytes32 hex)
  - `status` ("pending" | "paid" | "expired")
  - `expiresAt`
  - `createdAt`

- `invoice_items`
  - `invoiceId`
  - `skuId`
  - `qty`

- `orders`
  - `id`
  - `invoiceId`
  - `txHash`
  - `paidAt`

- `entitlements`
  - `id`
  - `invoiceId`
  - `skuId`
  - `downloadUrl` (nullable)
  - `claimCode` (nullable)
  - `expiresAt`
  - `createdAt`

- `agent_actions`
  - `id`
  - `type` ("price_change" | "credit" | "invoice")
  - `payload` (json)
  - `createdAt`

---

## 12) Watcher / reconciliation

### What we watch
- TIP-20 `TransferWithMemo` events on supported stablecoin token contract(s).

Source:
- https://docs.tempo.xyz/guide/payments/transfer-memos
- TIP-20 memo spec: https://docs.tempo.xyz/protocol/tip20/spec

### Matching logic
When event observed:
- `to == storeTreasuryAddress`
- `token == expectedToken`
- `memo == invoice.memo`
- `amount >= invoice.amount` (allow overpay? v0: require ==)
If match:
- mark invoice paid
- create order
- generate entitlements

### Confirmations
- Tempo is fast; still, wait for 1–2 blocks to avoid reorg issues (v0: 1 block).

---

## 13) Fulfillment / storage

### Storage
- Cloudflare R2 or S3 compatible
- Store objects as:
  - `goods/<skuId>/<version>/file.zip`
  - `previews/<skuId>.jpg`

### Delivery
- Generate **signed URL** per entitlement, TTL 10 minutes.
- Optional: single-use token gate:
  - user calls `/claim` which returns signed URL only once; subsequent calls require cooldown.

### Consult “skill token” SKU
- Fulfillment is a claim code + redirect to calendly/booking form
- Still tied to onchain payment.

---

## 14) Security & safety (Vend failure-mode hardening)

### Threats we expect
- Social engineering the agent into discounts/freebies
- Prompt injection to call privileged tools
- Agent hallucinating payment instructions
- Replay/double-claim
- “Refund farming”

### Mitigations (v0)
- **Tool gating**: agent cannot set amounts; backend computes prices.
- **Tx firewall**: any agent-initiated transaction must match allowlisted call targets & selectors.
- **No raw address output**: UI renders a payment panel from invoice object.
- **Claim idempotency**: entitlement state machine (unclaimed → claimed → expired).
- **Budget caps**: Access Key spending limits + daily counters.
- **Audit log**: store all agent actions (for debugging + demo).

---

## 15) Implementation plan (timeboxed)

### Day 0.5: scaffolding
- Next.js app + Privy provider + embedded wallet creation
- Catalog UI (hardcoded SKUs)

### Day 1: payments + invoice
- DB models (Prisma)
- Create invoice endpoint
- Client-side pay flow with sponsorship
- TransferWithMemo integration

### Day 2: watcher + fulfillment
- Watch TransferWithMemo events
- Order/entitlement creation
- Signed URL delivery

### Day 3: chat agent
- Chat endpoint + tool calls
- Agent can create invoices + guide user to checkout
- Guardrails

### Day 4: agent autonomy hook
- Access Key provisioning flow (owner)
- Store credit issuance tool (within cap)

### Day 5: polish + demo
- Clean UI, tight demo script
- “agent buyer” script or curl walkthrough

---

## 16) Repo structure (suggested)

```
agending/
  apps/web/                 # Next.js
    app/                    # routes
    components/
    lib/
      tempo/                # wagmi/viem tempo config
      privy/
      agent/
  apps/worker/              # watcher/indexer
  packages/shared/
    types/
    memo/
    pricing/
  prisma/
  docs/
    SPEC.md
```

---

## 17) Open choices (defaults provided)

These are optional to revisit, not blockers:
1) **LLM provider**: default OpenAI via Vercel AI SDK (streaming).
2) **Storage**: default Cloudflare R2.
3) **DB**: default SQLite locally, Postgres later.
4) **Refund vs credit**: v0 prioritizes store credit; refunds are owner-only except a tiny window.
5) **Price changes**: v0 allows within clamp; can disable if time is tight.

---

## 18) Acceptance criteria (v0)

- [ ] User can login (Privy) and auto-create embedded wallet.
- [ ] User can chat with manager agent and generate an invoice.
- [ ] User can pay invoice with TIP-20 `transferWithMemo` (gas sponsored).
- [ ] Backend detects payment via `TransferWithMemo` and unlocks goods.
- [ ] User can download/claim goods.
- [ ] Agent can issue store credit/refund within a fixed budget (either enforced by Access Key or server cap).
- [ ] Basic admin can add/edit SKUs and view orders.

---

## 19) Appendix: key reference links
- Tempo Transaction spec: https://docs.tempo.xyz/protocol/transactions/spec-tempo-transaction
- Access Keys precompile: https://docs.tempo.xyz/protocol/transactions/AccountKeychain
- Sponsor user fees: https://docs.tempo.xyz/guide/payments/sponsor-user-fees
- Transfer memos: https://docs.tempo.xyz/guide/payments/transfer-memos
- TIP-20 spec (memos): https://docs.tempo.xyz/protocol/tip20/spec
- Tempo connection details: https://docs.tempo.xyz/quickstart/connection-details
- Privy auto wallet creation: https://docs.privy.io/basics/react/advanced/automatic-wallet-creation

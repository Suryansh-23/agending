# Phase 3 — Web App UI (Storefront + Chat + Claim)

## Objective
Deliver the user-facing experience: browse → chat → invoice → pay → claim,
with a "poppy vending machine" aesthetic and embedded chat.

## Routes
- `/` catalog (3–6 SKUs)
- `/sku/[id]` product detail
- `/chat` chat UI
- `/claim/[invoiceId]` claim page
- `/admin` minimal admin (SKU + orders)

## UI states
```mermaid
stateDiagram-v2
  [*] --> Browse
  Browse --> Chat: Ask agent
  Chat --> Invoice: Generate invoice
  Invoice --> Pay: One-click pay
  Pay --> Pending: Await chain
  Pending --> Claim: Paid
  Claim --> [*]
```

## Visual direction (pastel poppy)
- Palette: soft coral/peach, warm cream, muted teal accents
- Materials: rounded plastic shell + glossy highlights
- Typography: playful, slightly rounded display font for headings; clean sans for body
- Motif: slot windows, product capsules, lever-like CTA

## UI system
- Use shadcn/ui as the base component library
- Override tokens + components to fit the vending aesthetic

## Component plan
- `VendingShell` (chrome + frame)
- `ProductSlots` (SKU capsules)
- `ChatPanel` (embedded right-side or lower panel)
- `InvoicePanel` (amount, token, memo)
- `ClaimPanel` (download links)

## Pseudocode (invoice panel)
```
render InvoicePanel:
  show amount + token + payTo
  never display raw payment instructions in chat
  show Pay button -> trigger transferWithMemo
```

## References
- privy-next-tempo layout + auth patterns
- examples/payments App.tsx for memo + feePayer

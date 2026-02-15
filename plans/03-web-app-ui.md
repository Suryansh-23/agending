# Phase 3 — Web App UI (Modern Minimalist Pivot)

## Objective
Deliver the user-facing experience: browse → chat → invoice → pay → claim,
with a high-polish, "Linear-style" chat-first vending interface.
Focus on clean typography (Inter), subtle borders, backdrop blurs, and a neutral Zinc palette with deep indigo accents.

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

## Visual Direction (Linear/Vercel Aesthetic)
- **Palette**: Neutral Zinc/Slate (cool grays), stark black/white contrast.
- **Accents**: Deep Indigo/Blurple for primary actions; subtle borders (`border-border/40`).
- **Materials**: Matte surfaces, backdrop blurs (`backdrop-blur-xl`), subtle gradients.
- **Typography**: Inter (sans-serif), clean, legible, `tracking-tight` headings.
- **Motif**: Floating panels, precision, "software-as-tool", minimalist.

## UI System
- Use shadcn/ui (Zinc theme) as the base component library.
- Customize radius to `0.5rem` or `0.375rem`.
- Focus on `ring-offset`, `focus-visible`, and micro-interactions.

## Component Plan
- `VendingShell`: Clean, floating container with subtle border and shadow.
- `ProductGrid`: Grid of `ProductSlot` cards (simple, image + text + price).
- `ChatPanel`: Minimalist chat interface (no heavy bubbles, clean input).
- `InvoiceDrawer`: Slide-up or fly-out panel with receipt-like details.
- `ClaimPanel`: Simple, clean download/access view.

## Pseudocode (invoice panel)
```
render InvoicePanel:
  show amount + token + payTo
  never display raw payment instructions in chat
  show Pay button -> trigger transferWithMemo
```

## References
- Linear, Vercel, Raycast design systems.
- `privy-next-tempo` layout + auth patterns.
- `examples/payments` App.tsx for memo + feePayer.

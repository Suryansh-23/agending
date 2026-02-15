# Phase 5 — Invoice + Sponsored Payments

## Objective
Generate invoices and accept gasless TIP-20 payments with memos.

## API contract
```ts
// POST /api/invoice
type CreateInvoiceRequest = {
  skuIds: string[]
  token: "AlphaUSD" | "BetaUSD"
}

type CreateInvoiceResponse = {
  invoiceId: string
  amount: string
  token: `0x${string}`
  payTo: `0x${string}`
  memoBytes32: `0x${string}`
  expiresAt: string
}
```

## Memo generation
```ts
const memo = memoFromInvoiceId(invoiceId) // keccak256("agending:" + invoiceId)
```

## Client payment (wagmi/viem)
```ts
const transfer = Hooks.token.useTransferSync()
transfer.mutate({
  token: alphaUsd,
  to: invoice.payTo,
  amount: parseUnits(invoice.amount, 6),
  memo: invoice.memoBytes32,
  feePayer: true,
})
```

## Fee sponsorship setup
```ts
import { withFeePayer } from "viem/tempo"

transports: {
  [tempoModerato.id]: withFeePayer(
    http(),
    http("https://sponsor.moderato.tempo.xyz")
  )
}
```

## Type references
```ts
type InvoiceRecord = {
  id: string
  payTo: `0x${string}`
  token: `0x${string}`
  memo: `0x${string}`
  amount: string
  status: 'pending' | 'paid' | 'expired'
}
```

## Pseudocode (invoice create)
```
POST /api/invoice
  lookup SKUs
  compute total
  memo = keccak256("agending:" + invoiceId)
  store invoice (pending)
  return invoice object
```

## References
- examples/payments/src/App.tsx
- Tempo sponsor fees doc
